/* documents.js
   Documents UI + simulated uploads
   - stores docs in localStorage (key: "documents")
   - supports: simulated upload (client-side only), add/edit/delete metadata
   - preview cards include icon, filename, uploaded date
   - delete/edit show confirmations / editable metadata
   - export/import JSON for simple backup
   - image/pdf preview (stores fileData in localStorage for demo)
*/

(function(){
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(() => {
    const listEl = document.getElementById('documentsList');
    if (!listEl) return; // only init on documents page

    // DOM refs
    const fileInput = document.getElementById('fileInput');
    const importFile = document.getElementById('importFile');
    const addExampleBtn = document.getElementById('addExampleBtn');
    const exportBtn = document.getElementById('exportBtn');

    const nameInput = document.getElementById('docName');
    const categoryInput = document.getElementById('docCategory');
    const expiryInput = document.getElementById('docExpiry');
    const notesInput = document.getElementById('docNotes');
    const searchInput = document.getElementById('docSearch');
    const addBtn = document.getElementById('addDocBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    const formTitle = document.getElementById('formTitle');

    // documents array stored in localStorage as objects:
    // { id, name, category, expiry, notes, uploadedAt, fileName, fileType, fileData }
    let documents = JSON.parse(localStorage.getItem('documents') || '[]');

    // editing state
    let editingIndex = null;

    // helper: save
    function saveDocs(){
      try {
        localStorage.setItem('documents', JSON.stringify(documents));
      } catch (err) {
        // localStorage can fail on very large data URLs - warn the user
        console.warn('Failed to save to localStorage:', err);
        alert('Warning: saving failed (maybe storage limit). Try exporting your data and remove large files.');
      }
    }

    // helper: simple mime -> icon mapping
    function iconForType(type, fileName){
      const ext = (fileName || '').split('.').pop().toLowerCase();
      if (/pdf/.test(type) || ext === 'pdf') return '📄'; // PDF icon
      if (/image/.test(type) || ['jpg','jpeg','png','gif','svg','webp'].includes(ext)) return '🖼️';
      if (/word|officedocument/.test(type) || ['doc','docx'].includes(ext)) return '📝';
      if (/excel|spreadsheet/.test(type) || ['xls','xlsx','csv'].includes(ext)) return '📊';
      if (/zip|compressed/.test(type) || ['zip','rar'].includes(ext)) return '🗜️';
      return '📁';
    }

    // render UI cards
    function renderDocs(){
      const q = (searchInput.value || '').trim().toLowerCase();
      listEl.innerHTML = '';

      const filtered = documents.filter(d => {
        if (!q) return true;
        return (d.name && d.name.toLowerCase().includes(q)) ||
               (d.category && d.category.toLowerCase().includes(q)) ||
               (d.notes && d.notes.toLowerCase().includes(q)) ||
               (d.fileName && d.fileName.toLowerCase().includes(q));
      });

      if (filtered.length === 0){
        const p = document.createElement('p');
        p.className = 'muted';
        p.textContent = 'No documents found.';
        listEl.appendChild(p);
        return;
      }

      filtered.forEach((d, idx) => {
        const card = document.createElement('article');
        card.className = 'card post';
        const fileIcon = iconForType(d.fileType || '', d.fileName || d.name);
        const uploaded = d.uploadedAt ? new Date(d.uploadedAt).toLocaleString() : '—';

        // Expiry badge (visual only)
        let expiryHtml = '';
        if (d.expiry) {
          const daysLeft = Math.ceil((new Date(d.expiry) - new Date()) / (1000*60*60*24));
          if (daysLeft < 0) {
            expiryHtml = `<span style="color:#b91c1c; font-weight:700"> • Expired</span>`;
          } else if (daysLeft <= 30) {
            expiryHtml = `<span style="color:#c2410c; font-weight:700"> • Expires soon</span>`;
          } else {
            expiryHtml = ` • Expires: <strong>${escapeHtml(d.expiry)}</strong>`;
          }
        }

        card.innerHTML = `
          <div style="display:flex; gap:0.8rem; align-items:center;">
            <div style="font-size:1.6rem; width:46px; height:46px; display:flex; align-items:center; justify-content:center; border-radius:8px; background:linear-gradient(135deg,var(--blue),var(--orange)); color:#fff;">
              ${fileIcon}
            </div>
            <div style="flex:1">
              <h3 style="margin-bottom:6px;">${escapeHtml(d.name)}</h3>
              <div class="post-meta">
                ${d.fileName ? `<strong>${escapeHtml(d.fileName)}</strong> • ` : ''}
                Category: <strong>${escapeHtml(d.category)}</strong>
                ${expiryHtml}
                <br>
                <span style="opacity:.85; font-size:.95rem">Uploaded: ${escapeHtml(uploaded)}</span>
              </div>
              <p class="small" style="margin-top:8px; opacity:0.95">${escapeHtml(d.notes || 'No notes')}</p>
            </div>
          </div>

          <div style="display:flex; gap:0.5rem; margin-top:0.75rem;">
            <button data-id="${idx}" class="btn-outline editDoc">Edit</button>
            <button data-id="${idx}" class="btn-outline deleteDoc">Delete</button>
            <button data-id="${idx}" class="btn-outline previewDoc">Preview</button>
          </div>
        `;
        listEl.appendChild(card);
      });
    }

    // simple escape
    function escapeHtml(s){ if(s === undefined || s === null) return ''; return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

    // Add / save metadata
    function addOrSaveDoc(){
      const name = (nameInput.value || '').trim();
      if (!name) { alert('Document name is required.'); return; }

      // If editing, update; else create new placeholder doc (file upload populates fileData)
      if (editingIndex === null){
        const doc = {
          id: Date.now().toString(36) + Math.random().toString(36).slice(2,7),
          name,
          category: categoryInput.value || 'Other',
          expiry: expiryInput.value || '',
          notes: (notesInput.value || '').trim(),
          uploadedAt: new Date().toISOString(),
          fileName: '',
          fileType: '',
          fileData: '' // empty until file uploaded
        };
        documents.push(doc);
      } else {
        const existing = documents[editingIndex];
        existing.name = name;
        existing.category = categoryInput.value || 'Other';
        existing.expiry = expiryInput.value || '';
        existing.notes = (notesInput.value || '').trim();
        // keep fileName, fileType, fileData, uploadedAt
        editingIndex = null;
        addBtn.textContent = 'Add Document';
        cancelEditBtn.style.display = 'none';
        formTitle.textContent = 'Add / Edit Document Metadata';
      }

      saveDocs();
      renderDocs();
      clearForm();
    }

    // start editing index
    function startEdit(idx){
      const d = documents[idx];
      if (!d) return;
      editingIndex = idx;
      nameInput.value = d.name || '';
      categoryInput.value = d.category || 'Other';
      expiryInput.value = d.expiry || '';
      notesInput.value = d.notes || '';
      addBtn.textContent = 'Save Changes';
      cancelEditBtn.style.display = '';
      formTitle.textContent = 'Edit Document';
      nameInput.focus();
    }

    function cancelEdit(){
      editingIndex = null;
      addBtn.textContent = 'Add Document';
      cancelEditBtn.style.display = 'none';
      formTitle.textContent = 'Add / Edit Document Metadata';
      clearForm();
    }

    function clearForm(){
      nameInput.value = '';
      notesInput.value = '';
      expiryInput.value = '';
      // keep category for convenience
    }

    // delete with confirm
    function deleteDoc(idx){
      if (!confirm('Delete this document? This action cannot be undone.')) return;
      documents.splice(idx,1);
      saveDocs();
      renderDocs();
      if (editingIndex !== null && editingIndex === idx) cancelEdit();
    }

    // preview — shows a modal with image/pdf or fallback
    function previewDoc(idx){
      const d = documents[idx];
      if (!d) return alert('No preview available for this item.');

      // overlay
      const overlay = document.createElement('div');
      overlay.className = 'preview-overlay'; // styled in CSS
      overlay.tabIndex = -1;

      // box
      const box = document.createElement('div');
      box.className = 'preview-box';

      // header / info
      const header = document.createElement('div');
      header.style.display = 'flex';
      header.style.justifyContent = 'space-between';
      header.style.alignItems = 'center';
      header.style.gap = '12px';

      const title = document.createElement('h3');
      title.style.margin = '0';
      title.textContent = d.name || d.fileName || 'Document preview';

      const closeBtn = document.createElement('button');
      closeBtn.className = 'btn-outline';
      closeBtn.textContent = 'Close';
      closeBtn.addEventListener('click', () => overlay.remove());

      header.appendChild(title);
      header.appendChild(closeBtn);

      // content container
      const content = document.createElement('div');
      content.style.marginTop = '0.6rem';

      // If we have fileData (data URL), show image/pdf
      if (d.fileData) {
        if (d.fileType && d.fileType.startsWith('image/') || /\.(jpg|jpeg|png|gif|svg|webp)$/i.test(d.fileName || '')) {
          const img = document.createElement('img');
          img.src = d.fileData;
          img.alt = d.fileName || d.name || 'image';
          img.style.maxWidth = '100%';
          img.style.maxHeight = '60vh';
          img.style.display = 'block';
          img.style.margin = '0 auto';
          content.appendChild(img);
        } else if (d.fileType === 'application/pdf' || /\.pdf$/i.test(d.fileName || '')) {
          // embed pdf
          const embed = document.createElement('embed');
          embed.src = d.fileData;
          embed.type = 'application/pdf';
          embed.style.width = '100%';
          embed.style.height = '60vh';
          content.appendChild(embed);
        } else {
          // other types - show metadata and a download link
          const p = document.createElement('p');
          p.textContent = `Preview not available for this file type (${d.fileType || 'unknown'}). You can download the file below.`;
          content.appendChild(p);
        }

        // download link
        const dlWrap = document.createElement('div');
        dlWrap.style.display = 'flex';
        dlWrap.style.justifyContent = 'flex-end';
        dlWrap.style.marginTop = '0.8rem';

        const a = document.createElement('a');
        a.href = d.fileData;
        a.download = d.fileName || (d.name || 'download');
        a.className = 'btn';
        a.textContent = 'Download';
        dlWrap.appendChild(a);
        content.appendChild(dlWrap);
      } else {
        // no fileData stored — fallback
        const p = document.createElement('p');
        p.textContent = 'No preview data was stored for this item. If you want to preview this file, re-upload it using the Upload File control (choose the original file).';
        content.appendChild(p);

        if (d.fileName) {
          const meta = document.createElement('p');
          meta.className = 'muted small';
          meta.style.marginTop = '0.6rem';
          meta.textContent = `Filename: ${d.fileName} • Type: ${d.fileType || 'unknown'}`;
          content.appendChild(meta);
        }
      }

      // footer / details
      const footer = document.createElement('div');
      footer.style.marginTop = '0.8rem';
      footer.style.display = 'flex';
      footer.style.justifyContent = 'space-between';
      footer.style.alignItems = 'center';

      const info = document.createElement('div');
      info.className = 'muted small';
      info.textContent = `Category: ${d.category || '—'} • Uploaded: ${new Date(d.uploadedAt).toLocaleString()}`;

      footer.appendChild(info);

      box.appendChild(header);
      box.appendChild(content);
      box.appendChild(footer);

      overlay.appendChild(box);
      document.body.appendChild(overlay);

      // close on overlay click (outside box)
      overlay.addEventListener('click', (ev) => {
        if (ev.target === overlay) overlay.remove();
      });
    }

    // handle actual file input — reads file as DataURL and stores fileData
    fileInput.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;

      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;

        // Create a document entry using file metadata + fileData
        const doc = {
          id: Date.now().toString(36) + Math.random().toString(36).slice(2,7),
          name: f.name.replace(/\.[^/.]+$/, ""), // name without extension
          category: 'Other',
          expiry: '',
          notes: '',
          uploadedAt: new Date().toISOString(),
          fileName: f.name,
          fileType: f.type || '',
          fileData: dataUrl
        };
        documents.push(doc);
        saveDocs();
        renderDocs();
      };

      // read file as data URL for preview (images + pdfs)
      reader.readAsDataURL(f);

      // reset input so same file can be reselected later
      fileInput.value = '';
    });

    // Add example/demo files (samples don't include fileData; BRP image will have no preview until upload)
    addExampleBtn.addEventListener('click', ()=>{
      const sample = [
        { name: 'Passport', category:'Identity', expiry:'2029-08-15', notes:'Passport scanned copy (demo)', uploadedAt:new Date().toISOString(), fileName:'Passport.pdf', fileType:'application/pdf', fileData: '' },
        { name: 'BRP Card', category:'Visa', expiry:'2025-11-01', notes:'BRP card front image (demo)', uploadedAt:new Date().toISOString(), fileName:'BRP.jpg', fileType:'image/jpeg', fileData: '' },
        { name: 'CAS Letter', category:'University', expiry:'', notes:'Offer letter from uni (demo)', uploadedAt:new Date().toISOString(), fileName:'CAS_Letter.pdf', fileType:'application/pdf', fileData: '' }
      ];
      // push samples (keep unique ids)
      sample.forEach(s => documents.push(Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2,7) }, s)));
      saveDocs();
      renderDocs();
    });

    // Export JSON
    exportBtn.addEventListener('click', ()=>{
      const data = JSON.stringify(documents, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'newroots-documents.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });

    // Import JSON
    importFile.addEventListener('change', (e)=>{
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const json = JSON.parse(reader.result);
          if (!Array.isArray(json)) throw new Error('Invalid file format');
          // simple merge by adding imported items
          json.forEach(item => {
            // add id if missing
            if (!item.id) item.id = Date.now().toString(36) + Math.random().toString(36).slice(2,7);
            // ensure known properties exist
            if (!('fileData' in item)) item.fileData = '';
            documents.push(item);
          });
          saveDocs();
          renderDocs();
          importFile.value = '';
          alert('Import complete');
        } catch (err) {
          alert('Failed to import: ' + err.message);
        }
      };
      reader.readAsText(f);
    });

    // delegated click handlers
    document.addEventListener('click', (e) => {
      const edit = e.target.closest('.editDoc');
      const del = e.target.closest('.deleteDoc');
      const prev = e.target.closest('.previewDoc');

      if (edit){
        const id = parseInt(edit.dataset.id, 10);
        if (!Number.isNaN(id)) startEdit(id);
      } else if (del){
        const id = parseInt(del.dataset.id, 10);
        if (!Number.isNaN(id)) deleteDoc(id);
      } else if (prev){
        const id = parseInt(prev.dataset.id, 10);
        if (!Number.isNaN(id)) previewDoc(id);
      }
    });

    // wire add/save/cancel/search
    addBtn.addEventListener('click', addOrSaveDoc);
    cancelEditBtn.addEventListener('click', cancelEdit);
    searchInput.addEventListener('input', renderDocs);

    // initial render
    renderDocs();
  });
})();
