// ===== Birdy accounts: add, edit, delete and search. Saved in the browser (localStorage) =====

// the saved accounts (an empty list if nothing is saved yet)
let users = JSON.parse(localStorage.getItem('users')) || [];
// the number of the account we are editing (null = we are adding a new one)
let editIndex = null;

// the elements of the page
const form = document.getElementById('crudForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const searchInput = document.getElementById('search');
const userList = document.getElementById('userList');
const submitBtn = document.getElementById('submitBtn');
const emptyMsg = document.getElementById('emptyMsg');

renderUsers();

// add a new account or save the changes of an old one
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  if (!name || !email) return;

  const user = { name, email };

  if (editIndex === null) {
    users.push(user);
  } else {
    users[editIndex] = user;
    editIndex = null;
    submitBtn.textContent = '➕ Add';
    submitBtn.classList.remove('update-btn');
    submitBtn.classList.add('add-btn');
  }

  nameInput.value = '';
  emailInput.value = '';
  saveToLocalStorage();
  renderUsers();
});

// search while typing
searchInput.addEventListener('input', renderUsers);

// show the accounts on the page
function renderUsers() {
  const filter = searchInput.value.toLowerCase();
  userList.innerHTML = '';
  let shown = 0;

  users.forEach((user, index) => {
    // skip the accounts that do not match the search
    if (
      !user.name.toLowerCase().includes(filter) &&
      !user.email.toLowerCase().includes(filter)
    ) return;

    shown++;
    const li = document.createElement('li');

    // round letter (first letter of the name)
    const avatar = document.createElement('span');
    avatar.className = 'avatar';
    avatar.textContent = user.name.charAt(0).toUpperCase();

    // name and email (textContent is safe: it never runs HTML code)
    const info = document.createElement('div');
    info.className = 'info';
    const strong = document.createElement('strong');
    strong.textContent = user.name;
    const small = document.createElement('small');
    small.textContent = user.email;
    info.appendChild(strong);
    info.appendChild(small);

    // buttons
    const actions = document.createElement('div');
    actions.className = 'actions';

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit';
    editBtn.onclick = () => editUser(index);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete';
    deleteBtn.onclick = () => deleteUser(index);

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(avatar);
    li.appendChild(info);
    li.appendChild(actions);
    userList.appendChild(li);
  });

  // show the message only when nothing is shown
  emptyMsg.style.display = shown === 0 ? 'block' : 'none';
}

// put the account in the form to edit it
function editUser(index) {
  nameInput.value = users[index].name;
  emailInput.value = users[index].email;
  editIndex = index;

  submitBtn.textContent = '🔄 Update';
  submitBtn.classList.remove('add-btn');
  submitBtn.classList.add('update-btn');
}

// delete an account
function deleteUser(index) {
  users.splice(index, 1);
  saveToLocalStorage();
  renderUsers();
}

// save the list in the browser
function saveToLocalStorage() {
  localStorage.setItem('users', JSON.stringify(users));
}
