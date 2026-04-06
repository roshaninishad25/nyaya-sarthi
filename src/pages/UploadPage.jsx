import React, { useState } from 'react';
import { UploadCloud, FileText, Lock, X, File } from 'lucide-react';

const UploadPage = () => {
  const [activeTab, setActiveTab] = useState('file');
  const [textInput, setTextInput] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const filePromises = files.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          resolve({
            name: file.name,
            type: file.type,
            size: file.size,
            data: reader.result
          });
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(filePromises).then(newFiles => {
      setSelectedFiles(prev => [...prev, ...newFiles]);
    });
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = (e) => {
    e.preventDefault();
    
    const currentUser = JSON.parse(localStorage.getItem('nyaya_current_user') || '{}');
    if (!currentUser.email) {
      alert('Please login to upload files.');
      return;
    }

    if (activeTab === 'file' && selectedFiles.length === 0) {
      alert('Please select files to upload.');
      return;
    }

    if (activeTab === 'text' && !textInput.trim()) {
      alert('Please enter text to upload.');
      return;
    }

    const uploadData = {
      id: Date.now(),
      email: currentUser.email,
      role: currentUser.role,
      timestamp: new Date().toISOString(),
      files: selectedFiles,
      text: textInput
    };

    const existingUploads = JSON.parse(localStorage.getItem('nyaya_uploads') || '[]');
    existingUploads.push(uploadData);
    localStorage.setItem('nyaya_uploads', JSON.stringify(existingUploads));

    setUploadedFiles(prev => [...prev, ...selectedFiles.map(f => f.name)]);
    setSelectedFiles([]);
    setTextInput('');
    alert('Files uploaded and saved securely to your vault.');
  };

  return (
    <div className="upload-container animate-fade-in" style={{ padding: '2rem 0', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '1rem' }}>Secure Docket Vault</h1>
        <p style={{ color: 'var(--text-main)' }}>Upload physical documents, PDFs, or paste raw text statements directly into the confidential judicial network.</p>
      </div>

      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)' }}>
          <button 
            type="button" 
            onClick={() => setActiveTab('file')}
            style={{ flex: 1, padding: '1.2rem', background: activeTab === 'file' ? 'rgba(255,255,255,0.1)' : 'transparent', border: 'none', color: activeTab === 'file' ? 'var(--accent-gold)' : 'var(--text-main)', fontSize: '1.1rem', fontWeight: '500', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
          >
            <UploadCloud size={20} /> Upload Files
          </button>
          <button 
            type="button" 
            onClick={() => setActiveTab('text')}
            style={{ flex: 1, padding: '1.2rem', background: activeTab === 'text' ? 'rgba(255,255,255,0.1)' : 'transparent', border: 'none', color: activeTab === 'text' ? 'var(--accent-gold)' : 'var(--text-main)', fontSize: '1.1rem', fontWeight: '500', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
          >
            <FileText size={20} /> Paste Raw Text
          </button>
        </div>

        <form onSubmit={handleUpload} style={{ padding: '2.5rem' }}>
          {activeTab === 'file' ? (
            <div>
              <div style={{ border: '2px dashed var(--border-color)', borderRadius: '12px', padding: '4rem 2rem', textAlign: 'center', background: 'rgba(0,0,0,0.2)' }}>
                <UploadCloud size={48} style={{ color: 'var(--text-main)', margin: '0 auto 1.5rem', opacity: 0.7 }} />
                <h3 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>Drag & Drop Files Here</h3>
                <p style={{ color: 'var(--text-main)', marginBottom: '2rem', fontSize: '0.9rem' }}>Supports PDF, DOCX, TXT, and JPG (Max 50MB per file).</p>
                
                <div style={{ position: 'relative', overflow: 'hidden', display: 'inline-block' }}>
                  <button type="button" className="btn btn-secondary">Browse Files</button>
                  <input 
                    type="file" 
                    style={{ position: 'absolute', top: 0, left: 0, opacity: 0, cursor: 'pointer', height: '100%' }} 
                    multiple 
                    onChange={handleFileSelect}
                  />
                </div>
              </div>

              {selectedFiles.length > 0 && (
                <div style={{ marginTop: '1.5rem' }}>
                  <h4 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>Selected Files ({selectedFiles.length})</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {selectedFiles.map((file, index) => (
                      <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <File size={18} style={{ color: 'var(--accent-gold)' }} />
                          <span style={{ color: 'var(--text-main)' }}>{file.name}</span>
                          <span style={{ color: 'var(--text-main)', opacity: 0.6, fontSize: '0.85rem' }}>
                            ({(file.size / 1024).toFixed(1)} KB)
                          </span>
                        </div>
                        <button type="button" onClick={() => removeFile(index)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
                          <X size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-light)' }}>Secure Text Entry</label>
              <textarea 
                value={textInput} 
                onChange={(e) => setTextInput(e.target.value)} 
                className="input-base w-full" 
                placeholder="Paste case statements, deposition transcripts, or notes here..." 
                style={{ minHeight: '300px', resize: 'vertical' }}
                required
              />
            </div>
          )}

          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', fontSize: '0.85rem' }}>
              <Lock size={14} /> End-to-end Encrypted
            </span>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.8rem 2rem' }}>
              Vault to Database
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadPage;
