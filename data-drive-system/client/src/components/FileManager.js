import React, { useEffect, useState, useRef } from 'react';
import api from '../services/api';

function FileManager({ token, onLogout }) {
  const [currentFolderId, setCurrentFolderId] = useState(null); // null means root
  const [folders, setFolders] = useState([]);
  const [files, setFiles] = useState([]);
  const [folderName, setFolderName] = useState('');
  const [file, setFile] = useState(null);
  const [renameFolderId, setRenameFolderId] = useState(null);
  const [renameFolderName, setRenameFolderName] = useState('');
  const [breadcrumb, setBreadcrumb] = useState([{ id: null, name: 'Root' }]);

  // Ref for file input to reset after upload
  const fileInputRef = useRef(null);

  // Fetch folders and files in the current folder
  const fetchContents = async () => {
    try {
      const resFolders = await api.get(`/folders?parent=${currentFolderId || ''}`);
      const resFiles = await api.get(`/files?folder=${currentFolderId || ''}`);
      setFolders(resFolders.data);
      setFiles(resFiles.data);
    } catch {
      alert('Failed to load files and folders');
    }
  };

  useEffect(() => {
    fetchContents();

    if (currentFolderId === null) {
      setBreadcrumb([{ id: null, name: 'Root' }]);
    } else {
      api.get(`/folders/${currentFolderId}`)
        .then(({ data }) => {
          setBreadcrumb([{ id: null, name: 'Root' }, { id: data._id, name: data.name }]);
        })
        .catch(() => {
          setBreadcrumb([{ id: null, name: 'Root' }]);
        });
    }
  }, [currentFolderId]);

  const createFolder = async () => {
    if (!folderName.trim()) return alert('Enter folder name');
    try {
      await api.post('/folders', { name: folderName, parent: currentFolderId });
      setFolderName('');
      fetchContents();
    } catch {
      alert('Failed to create folder');
    }
  };

  // Upload file and reset input via ref
  const uploadFile = async () => {
    if (!file) return alert('Choose a file');
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', currentFolderId || '');

    try {
      await api.post('/files/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = null;  // Reset file input display
      }
      fetchContents();
    } catch {
      alert('File upload failed');
    }
  };

  const deleteFolder = async (id) => {
    if (!window.confirm('Delete folder?')) return;
    try {
      await api.delete(`/folders/${id}`);
      fetchContents();
    } catch {
      alert('Failed to delete folder');
    }
  };

  const deleteFile = async (id) => {
    if (!window.confirm('Delete file?')) return;
    try {
      await api.delete(`/files/${id}`);
      fetchContents();
    } catch {
      alert('Failed to delete file');
    }
  };

  const renameFolder = async () => {
    if (!renameFolderName.trim() || !renameFolderId) return alert('Select folder and enter new name');
    try {
      await api.patch(`/folders/${renameFolderId}`, { name: renameFolderName });
      setRenameFolderId(null);
      setRenameFolderName('');
      fetchContents();
    } catch {
      alert('Failed to rename folder');
    }
  };

  const onBreadcrumbClick = (id, index) => {
    setCurrentFolderId(id);
    setBreadcrumb(prev => prev.slice(0, index + 1));
    setRenameFolderId(null);
    setRenameFolderName('');
  };

  return (
    <div style={{ maxWidth: 700, margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <button onClick={onLogout} style={{ float: 'right', marginTop: 20 }}>Logout</button>
      <h2 style={{ marginTop: 0 }}>Folder Contents</h2>

      <nav style={{ marginBottom: 20 }}>
        {breadcrumb.map((crumb, i) => (
          <span key={crumb.id || 'root'}>
            <button
              onClick={() => onBreadcrumbClick(crumb.id, i)}
              style={{
                background: 'none',
                border: 'none',
                color: i === breadcrumb.length - 1 ? '#333' : '#007bff',
                cursor: i === breadcrumb.length - 1 ? 'default' : 'pointer',
                fontWeight: i === breadcrumb.length - 1 ? 'bold' : 'normal',
                textDecoration: i === breadcrumb.length - 1 ? 'none' : 'underline',
                padding: '0 5px',
              }}
              disabled={i === breadcrumb.length - 1}
            >
              {crumb.name}
            </button>
            {i < breadcrumb.length - 1 && ' / '}
          </span>
        ))}

        {currentFolderId && breadcrumb.length > 1 && (
          <button
            onClick={() => {
              const prev = breadcrumb[breadcrumb.length - 2];
              setCurrentFolderId(prev.id);
              setBreadcrumb(breadcrumb.slice(0, breadcrumb.length - 1));
              setRenameFolderId(null);
              setRenameFolderName('');
            }}
            style={{ marginLeft: 10 }}
          >
            ← Go Back
          </button>
        )}
      </nav>

      <section>
        <h3>Folders</h3>
        {folders.length === 0 && <p>No folders here</p>}
        <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
          {folders.map(f => (
            <li key={f._id} style={{ marginBottom: 8 }}>
              <button
                onClick={() => setCurrentFolderId(f._id)}
                style={{ fontWeight: 'bold', marginRight: 10, cursor: 'pointer' }}
              >
                📁 {f.name}
              </button>
              <button
                onClick={() => setRenameFolderId(f._id)}
                style={{ marginRight: 6 }}
              >
                Rename
              </button>
              <button onClick={() => deleteFolder(f._id)} style={{ color: 'red' }}>
                Delete
              </button>
            </li>
          ))}
        </ul>

        {renameFolderId && (
          <div style={{ marginTop: 10, marginBottom: 20 }}>
            <input
              placeholder="New folder name"
              value={renameFolderName}
              onChange={e => setRenameFolderName(e.target.value)}
              style={{ padding: 6, marginRight: 10, width: 250 }}
            />
            <button onClick={renameFolder} style={{ marginRight: 6 }}>Save</button>
            <button
              onClick={() => {
                setRenameFolderId(null);
                setRenameFolderName('');
              }}
            >
              Cancel
            </button>
          </div>
        )}

        <input
          placeholder="New Folder Name"
          value={folderName}
          onChange={e => setFolderName(e.target.value)}
          style={{ padding: 6, marginRight: 10, width: 250 }}
        />
        <button onClick={createFolder}>Create Folder</button>
      </section>

      <hr style={{ margin: '30px 0' }} />

      <section>
        <h3>Files</h3>
        {files.length === 0 && <p>No files here</p>}
        <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
          {files.map(f => (
            <li key={f._id} style={{ marginBottom: 8 }}>
              <a
                href={`${process.env.REACT_APP_API || 'http://localhost:8000/api'}/files/${f._id}`}
                target="_blank"
                rel="noreferrer"
                style={{ marginRight: 10 }}
              >
                📄 {f.originalName}
              </a>
              <button onClick={() => deleteFile(f._id)} style={{ color: 'red' }}>
                Delete
              </button>
            </li>
          ))}
        </ul>

        <input
          type="file"
          ref={fileInputRef}             // Attach ref here
          onChange={e => setFile(e.target.files[0])}
        />
        <button onClick={uploadFile} style={{ marginLeft: 10 }}>
          Upload File
        </button>
      </section>
    </div>
  );
}

export default FileManager;
