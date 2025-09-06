const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const cors = require('cors');
const fs = require('fs');
const docusign = require('docusign-esign');
const session = require('express-session');
const multer = require('multer');
const pool = require('./db');  // Import the database pool
const cron = require('node-cron');

dotenv.config();

// Multer storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads');
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    }
});

// Initialize multer middleware
const upload = multer({ storage: storage });

// App launcher
const app = express();


//use ---------------------------------------------------------------
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

 app.use(session({
    secret: "hjhcbsdjkvdv",
    resave: true,
    saveUninitialized: true,
 }));


app.use(cors({
    origin: '*', // Allow requests from your frontend development server
    methods: 'GET,POST,PUT,DELETE',
    credentials: true
}));


//POST -----------------------------------------------------------------------------------

// POST endpoint to send document -----------------------------------
app.post("/sendDocument", upload.single('file'), async (req, res) => {
    await checkToken(req);

    let { subject, message, recipients } = req.body;
    recipients = JSON.parse(recipients);

    const filePath = req.file.path;

    // Prepare the envelope request body
    let envelope = makeEnvelopeRem(subject, message, recipients, filePath);
    let envelopesApi = getEnvelopesApi(req);

    try {
        let results = await envelopesApi.createEnvelope(process.env.ACCOUNT_ID, { envelopeDefinition: envelope });
        console.log("Envelope results:", results);

        // Save email and recipient information to the database
        const client = await pool.connect();
        try {
            const emailInsertQuery = `INSERT INTO emails (subject, message, sender_name, sender_email, file_path, email_status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`;
            const emailInsertValues = [subject, message, 'Sender Name', 'sender@example.com', filePath, 'sent'];
            const emailResult = await client.query(emailInsertQuery, emailInsertValues);
            const emailId = emailResult.rows[0].id;

            for (let recipient of recipients) {
                const recipientInsertQuery = `INSERT INTO recipients (email_id, name, email, role, "order") VALUES ($1, $2, $3, $4, $5)`;
                const recipientInsertValues = [emailId, recipient.name, recipient.email, recipient.role, recipient.order];
                await client.query(recipientInsertQuery, recipientInsertValues);
            }
        } finally {
            client.release();
        }

        res.send('Document sent for signing successfully!');
    } catch (error) {
        console.error("Error creating envelope:", error);
        res.status(500).send('Error sending document for signing.');
    }
});



// POST endpoint to update document status ------------------------------------------------------------
app.post("/updateDocumentStatus", async (req, res) => {
    const { envelopeId, status } = req.body;

    try {
        const client = await pool.connect();
        const updateQuery = `UPDATE emails SET email_status = $1 WHERE envelope_id = $2`;
        await client.query(updateQuery, [status, envelopeId]);
        client.release();
        res.send('Document status updated successfully!');
    } catch (error) {
        console.error('Error updating document status:', error);
        res.status(500).send('Error updating document status.');
    }
});








// Function to get DocuSign Envelopes API instance ------------------------------------------------------
function getEnvelopesApi(req) {
    let dsApiClient = new docusign.ApiClient();
    dsApiClient.setBasePath(process.env.BASE_PATH);
    dsApiClient.addDefaultHeader('Authorization', 'Bearer ' + req.session.access_token);
    return new docusign.EnvelopesApi(dsApiClient);
}

// Function to create an envelope -------------------------------------------------------------------------
function makeEnvelopeRem(subject, message, recipients, filePath) {
    let docBytes = fs.readFileSync(filePath);
    let docBase64 = Buffer.from(docBytes).toString('base64');

    let document = new docusign.Document.constructFromObject({
        documentBase64: docBase64,
        name: 'Uploaded Document',
        fileExtension: 'pdf',
        documentId: '1',
    });

    let env = new docusign.EnvelopeDefinition();
    env.emailSubject = subject || 'Please sign this document';
    env.emailBlurb = message || '';

    env.documents = [document];
    fs.unlinkSync(filePath);

    let signers = recipients.map((recipient, index) => {
        let signHere = docusign.SignHere.constructFromObject({
            anchorString: `**signature_${index + 1}**`,
            anchorYOffset: '10',
            anchorUnits: 'pixels',
            anchorXOffset: '20',
        });

        let signerTabs = docusign.Tabs.constructFromObject({
            signHereTabs: [signHere],
        });

        return docusign.Signer.constructFromObject({
            email: recipient.email,
            name: recipient.name,
            recipientId: String(index + 1),
            routingOrder: String(recipient.order),
            tabs: signerTabs,
        });
    });

    env.recipients = docusign.Recipients.constructFromObject({
        signers: signers,
    });

    env.status = 'sent';

    return env;
}

// Function to check and refresh token ----------------------------------------------------------
async function checkToken(req) {
    if (req.session.access_token && Date.now() < req.session.expires_at) {
        console.log("Re-using access_token", req.session.access_token);
    } else {
        console.log("Generating new access_token");
        let dsApiClient = new docusign.ApiClient();
        dsApiClient.setBasePath(process.env.BASE_PATH);
        const results = await dsApiClient.requestJWTUserToken(
            process.env.INTEGRATION_KEY,
            process.env.USER_ID,
            "signature",
            fs.readFileSync(path.join(__dirname, "private.key")),
            3600 // 1 hour
        );
        console.log(results.body);
        req.session.access_token = results.body.access_token;
        req.session.expires_at = Date.now() + (results.body.expires_in - 60) * 1000;
    }
}


//GET -----------------------------------------------------------------------------------------------------


// Serve the success page 
app.get("/success", async (req, res) => {
    res.sendFile(path.join(__dirname, "WellDone.html"));
});


app.get('/api/documents/status', async (req, res) => {
    console.log('Received request to /api/documents/status');
    try {
        const client = await pool.connect();
        console.log('Connected to the database');
        const query = `
            SELECT emails.id, emails.subject, emails.email_status, emails.created_at, 
                json_agg(json_build_object('name', recipients.name, 'email', recipients.email, 'role', recipients.role, 'order', recipients."order")) AS recipients
            FROM emails
            JOIN recipients ON emails.id = recipients.email_id
            GROUP BY emails.id;
        `;
        const result = await client.query(query);
        console.log('Query executed successfully');
        client.release();
        console.log('Document status fetched from database:', result.rows);
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching document status:', error);
        res.status(500).send('Error fetching document status.');
    }
});



// Start the server
app.listen(5000, () => {
    console.log("Server started on port 5000 _ for this DocuSignID :", process.env.USER_ID);
});
