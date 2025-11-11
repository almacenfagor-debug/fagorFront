
const tabs = document.querySelectorAll('.tab-btn');
const contentDiv = document.getElementById('content');
let authorized = false;

// Cambiar pestañas
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    loadTab(tab.dataset.tab);
  });
});

// Cargar datos de API
async function loadTab(tab) {
  contentDiv.innerHTML = '<p>Cargando...</p>';
  try {
    const res = await fetch(`http://localhost:8000/api/${tab}/`);
    const data = await res.json();
    renderTable(data, tab);
  } catch {
    contentDiv.innerHTML = '<p>Error al cargar datos.</p>';
  }
}


function renderTable(data, type) {
  if (!data.length) {
    contentDiv.innerHTML = '<p>No hay datos.</p>';
    return;
  }

  const table = document.createElement('table');
  const headers = Object.keys(data[0]);

  // Omitimos el primer header (por posición)
  let thead = '<tr>' + headers.slice(1).map(h => `<th>${h}</th>`).join('');
  if (authorized) thead += '<th>Acciones</th>';
  thead += '</tr>';
  table.innerHTML = thead;

  data.forEach(item => {
    const firstKey = Object.keys(item)[0]; // este es tu ID

    // omitimos el primer valor en las filas
    let row = '<tr>' + headers.slice(1).map(h => `<td>${item[h]}</td>`).join('');

    if (authorized) {
      row += `<td>
        <button class="action-btn edit" onclick="editItem('${type}', ${item[firstKey]})">Editar</button>
        <button class="action-btn delete" onclick="deleteItem('${type}', ${item[firstKey]})">Eliminar</button>
         <button class="action-btn create" onclick="createItem('${type}', ${item[firstKey]})">Crear</button>
      </td>`;
    }

    row += '</tr>';
    table.innerHTML += row;
  });

  contentDiv.innerHTML = '';
  contentDiv.appendChild(table);
}


// Cargar datos de API 2

async function loadTab2(tab) {
  contentDiv.innerHTML = '<p>Cargando...</p>';
  try {
    const res = await fetch(`http://localhost:8000/api/${tab}/`);
    const data = await res.json();
    renderTableCrud(data, tab);
  } catch {
    contentDiv.innerHTML = '<p>Error al cargar datos.</p>';
  }
}

//render table crud 2

function renderTableCrud(data, type) {
  if (!data.length) {
    contentDiv.innerHTML = '<p>No hay datos.</p>';
    return;
  }

  const table = document.createElement('table');
  const headers = Object.keys(data[0]);
  const firstKey = headers[0]; //  Primer campo (ID)

  //omitimos la primera columna en el encabezado
  let thead = '<tr>' + headers.slice(1).map(h => `<th>${h}</th>`).join('');
  if (authorized) thead += '<th>Acciones</th>';
  thead += '</tr>';
  table.innerHTML = thead;

  data.forEach(item => {
    const idValue = item[firstKey]; // valor del ID

    //  omitimos el primer valor (ID) en los inputs
    let row = `
      <tr>
        ${headers.slice(1).map(h => `
          <td>
            <input type="text" id="${idValue}_${h}" value="${item[h]}">
          </td>
        `).join('')}
        ${authorized ? `
          <td>
            <button class="action-edit" onclick="editItemNow('${type}', ${idValue})">Guardar</button>
            
          </td>
        ` : ''}
      </tr>
    `;

    table.innerHTML += row;
  });

  contentDiv.innerHTML = '';
  contentDiv.appendChild(table);
}


                               //RENDER CREATE TABLE

// Cargar datos de API 2

async function loadTab3(tab) {
  contentDiv.innerHTML = '<p>Cargando...</p>';
  try {
    const res = await fetch(`http://localhost:8000/api/${tab}/`);
    const data = await res.json();
    renderTableCrud2(data, tab);
  } catch {
    contentDiv.innerHTML = '<p>Error al cargar datos.</p>';
  }
}

//render table crud 2

function renderTableCrud2(data, type) {
  if (!data.length) {
    contentDiv.innerHTML = '<p>No hay datos.</p>';
    return;
  }

  const table = document.createElement('table');
  const headers = Object.keys(data[0]);
  const firstKey = headers[0]; //  Primer campo (ID)

  //omitimos la primera columna en el encabezado
  let thead = '<tr>' + headers.slice(1).map(h => `<th>${h}</th>`).join('');
  if (authorized) thead += '<th>Acciones</th>';
  thead += '</tr>';
  table.innerHTML = thead;

  data.forEach(item => {
    const idValue = item[firstKey]; // valor del ID

    //  omitimos el primer valor (ID) en los inputs
    let row = `
      <tr>
        ${headers.slice(1).map(h => `
          <td>
            <input type="text" id="${idValue}_${h}" value="${item[h]}">
          </td>
        `).join('')}
        ${authorized ? `
          <td>
            <button class="action-create" onclick="createItemNow('${type}', ${idValue})">Guardar</button>
            
          </td>
        ` : ''}
      </tr>
    `;

    table.innerHTML += row;
  });

  contentDiv.innerHTML = '';
  contentDiv.appendChild(table);
}




// Acciones CRUD

//Edit

function editItem(type, id){loadTab2(type)}
function editItemNow(type, itemId) {
  // 1. Seleccionamos todos los inputs de esta fila
  const rowInputs = document.querySelectorAll(`input[id^="${itemId}_"]`);
  const updatedData = {};

  // 2. Recorremos cada input para armar un objeto con los nuevos valores
  rowInputs.forEach(input => {
    // Ej: id="5_nombre" → ["5", "nombre"]
    const [id, field] = input.id.split('_');
    updatedData[field] = input.value;
  });

  console.log('Datos a enviar:', updatedData);

  // 3. Enviar al backend con fetch (PUT o POST)
  fetch(`http://localhost:8000/api/${type}/${itemId}`, {
    method: 'PUT', 
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedData)
  })
  .then(res => {
    if (res.ok) {
      alert('✅ Datos actualizados correctamente');
      loadTab(type);
    } else {
      alert('❌ Error al actualizar');
    }
  })
  .catch(err => {
    console.error(err);
    alert('⚠️ Error de conexión');
  });
}

//Create

function createItem(type, id){loadTab3(type)}
function createItemNow(type, itemId) {
  // 1. Seleccionamos todos los inputs de esta fila
  const rowInputs = document.querySelectorAll(`input[id^="${itemId}_"]`);
  const updatedData = {};

  // 2. Recorremos cada input para armar un objeto con los nuevos valores
  rowInputs.forEach(input => {
    // Ej: id="5_nombre" → ["5", "nombre"]
    const [id, field] = input.id.split('_');
    updatedData[field] = input.value;
  });

  console.log('Datos a enviar:', updatedData);

  // 3. Enviar al backend con fetch (PUT o POST)
  fetch(`http://localhost:8000/api/${type}`, {
    method: 'POST', 
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedData)
  })
  .then(res => {
    if (res.ok) {
      alert('✅ Datos actualizados correctamente');
      loadTab(type);
    } else {
      alert('❌ Error al actualizar');
    }
  })
  .catch(err => {
    console.error(err);
    alert('⚠️ Error de conexión');
  });
}

//delete

function deleteItem(type, id){
  if (confirm("¿Eliminar este item?")) {
    fetch(`http://localhost:8000/api/${type}/${id}`, { method: "DELETE" })
    .then(() => loadTab(type))
    .catch(() => alert("Error al eliminar"));
  }
}

// Modal Solicitud de Autorización
const modal = document.getElementById('authModal');
document.getElementById('requestAuth').onclick = () => modal.style.display='flex';
document.getElementById('closeModal').onclick = () => modal.style.display='none';
window.onclick = e => { if(e.target==modal) modal.style.display='none'; };


document.getElementById('submitRequest').onclick = async () => {
  const name = document.getElementById('name').value;
  const lastName = document.getElementById('lastName').value;
  const password = String(document.getElementById('password').value);
  const documentId = document.getElementById('documentId').value;
  const email = document.getElementById('email').value;
  const role = document.getElementById('role').value;
  const reason = document.getElementById('reason').value;
  console.log(name,lastName,documentId,email,role,reason)
  if(!name||!lastName||!documentId||!email||!reason||!role||!password) return alert("Complete todos los campos");
  const res = await fetch('http://localhost:8000/api/auth/request/', {  
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({name,lastName,email,documentId,role,password,reason})
    
  });
  alert(res.ok ? "Solicitud enviada" : "Error al enviar" );
  modal.style.display='none';
};


// Modal Login
const loginModal = document.getElementById('loginModal');
document.getElementById('loginToggle').onclick = () => loginModal.style.display='flex';
document.getElementById('closeLogin').onclick = () => loginModal.style.display='none';

document.getElementById('loginBtn').onclick = async () => {
  const documentId = document.getElementById('docId').value;
  const passLogin = String(document.getElementById('passLogin').value);
  console.log(passLogin, documentId)
  const res = await fetch('http://localhost:8000/api/auth/login/', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({documentId,passLogin})
  });
  if(res.ok){
    const data = await res.json();
    localStorage.setItem('token', data.token);
    authorized = true;
    alert("Login exitoso, permisos habilitados");
    loginModal.style.display='none';
    loadTab(document.querySelector('.tab-btn.active').dataset.tab);
  } else {
    alert("Credenciales inválidas o sin autorización");
  }
};



//Login close
document.getElementById('loginCloseToggle').onclick = () => {
  localStorage.clear();
  location.reload(true);
 
}

// Refresh automático
setInterval(() => {
  const activeTab = document.querySelector('.tab-btn.active').dataset.tab;
  loadTab(activeTab);
}, 60000);

// Inicial
loadTab('tool');