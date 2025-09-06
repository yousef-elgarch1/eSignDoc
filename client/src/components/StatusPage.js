import React, { useEffect, useState } from 'react';
import axios from 'axios';
import backgroundImage from '../assets/9566503.jpg';

const StatusPage = () => {
    const [documents, setDocuments] = useState([]);
    const [selectedDocIds, setSelectedDocIds] = useState(new Set());
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/documents/status');
                // Sort documents by creation date in descending order
                const sortedDocuments = response.data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
                setDocuments(sortedDocuments);
            } catch (error) {
                console.error('Error fetching document status:', error);
                setError('Error fetching document status.');
            }
        };

        fetchData();

        // Hide scrollbar on component mount
        document.body.style.overflow = 'hidden';

        // Clean up function to reset scrollbar visibility on component unmount
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    const handleCheckboxChange = (id) => {
        setSelectedDocIds(prevSelectedIds => {
            const newSelectedIds = new Set(prevSelectedIds);
            if (newSelectedIds.has(id)) {
                newSelectedIds.delete(id);
            } else {
                newSelectedIds.add(id);
            }
            return newSelectedIds;
        });
    };

    const handleDelete = async () => {
        if (selectedDocIds.size === 0) {
            alert('No documents selected for deletion.');
            return;
        }

        try {
            for (const id of selectedDocIds) {
                await axios.delete(`http://localhost:5000/api/documents/${id}`);
            }
            // Update the list after deletion
            setDocuments(documents.filter(doc => !selectedDocIds.has(doc.id)));
            setSelectedDocIds(new Set());
        } catch (error) {
            console.error('Error deleting documents:', error);
            setError('Error deleting documents.');
        }
    };

    return (
         <div style={{ ...styles.page, backgroundImage: `url(${backgroundImage})` }}>
            <h1 style={styles.title}>Sent Documents:</h1>
            {error && <div style={styles.errorMessage}>{error}</div>}
            <div style={styles.tableContainer}>
                {documents.length > 0 ? (
                    <>
                        <table style={styles.table}>
                            <thead>
                                <tr>
                                    <th>Select</th>
                                    <th>Subject</th>
                                    <th>Status</th>
                                    <th>Created At</th>
                                    <th>Recipients</th>
                                </tr>
                            </thead>
                            <tbody>
                                {documents.map((doc) => (
                                    <tr key={doc.id} style={styles.row}>
                                        <td>
                                            <input
                                                type="checkbox"
                                                checked={selectedDocIds.has(doc.id)}
                                                onChange={() => handleCheckboxChange(doc.id)}
                                            />
                                        </td>
                                        <td>{doc.subject}</td>
                                        <td style={{ ...styles.status, color: getStatusColor(doc.email_status) }}>
                                            {doc.email_status}
                                        </td>
                                        <td>{new Date(doc.created_at).toLocaleString()}</td>
                                        <td>
                                            <ul>
                                                {doc.recipients.map((rec, index) => (
                                                    <li key={index}>
                                                        {rec.name} ({rec.email}) - {rec.role}, Order: {rec.order}
                                                    </li>
                                                ))}
                                            </ul>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <button style={styles.deleteButton} onClick={handleDelete}>
                            Delete Selected
                        </button>
                    </>
                ) : (
                    <p>No documents found.</p>
                )}
            </div>
        </div>
    );
};

// Helper function to get status color
const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
        case 'sent':
            return 'green';
        case 'pending':
            return 'orange';
        case 'failed':
            return 'red';
        default:
            return 'black';
    }
};

// Styles
const styles = {
    page: {
        backgroundSize: 'cover',
        backgroundPosition:'cover',
        padding: '20px',
        color: '#fff',
        minHeight: '100vh'
    },
    title: {
        textAlign: 'center',
        marginBottom: '150px',
      
    },
    errorMessage: {
        color: 'red',
        marginBottom: '20px',
        textAlign: 'center'
    },
    tableContainer: {
        background: 'rgba(0, 0, 0, 0.5)', // Transparent background
        padding: '20px',
        borderRadius: '60px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
    },
    table: {
        width: '95%',
        borderCollapse: 'collapse',
        margin: '0 auto'
    },
    row: {
        cursor: 'pointer'
    },
    selectedRow: {
        backgroundColor:'rgba(0, 0, 0, 0.9)'
    },
    status: {
        padding: '3px',
        borderRadius: '50px'
    },
    deleteButton: {
        display: 'block',
        margin: '20px auto',
        padding: '10px 20px',
        backgroundColor: 'red',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    }
};

export default StatusPage;
