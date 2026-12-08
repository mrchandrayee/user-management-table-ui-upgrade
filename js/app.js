(() => {
  const users = [
    {id:1,name:"Ajay Sharma",email:"ajay@mail.com",role:"UI Designer",status:"Active"},
    {id:2,name:"Rahul Karma",email:"rahul@mail.com",role:"Frontend",status:"Pending"},
    {id:3,name:"Neha Verma",email:"neha@mail.com",role:"UI / UX",status:"Offline"},
    {id:4,name:"Priya Singh",email:"priya@mail.com",role:"Backend",status:"Active"},
    {id:5,name:"Arjun Mehta",email:"arjun@mail.com",role:"Frontend",status:"Active"},
    {id:6,name:"Aisha Khan",email:"aisha@mail.com",role:"UI Designer",status:"Pending"},
    {id:7,name:"Rohan Das",email:"rohan@mail.com",role:"Project Manager",status:"Offline"},
    {id:8,name:"Sneha Rao",email:"sneha@mail.com",role:"UI / UX",status:"Active"},
    {id:9,name:"Vikram Patel",email:"vikram@mail.com",role:"Backend",status:"Pending"},
    {id:10,name:"Meera Iyer",email:"meera@mail.com",role:"Frontend",status:"Active"},
    {id:11,name:"Kabir Joshi",email:"kabir@mail.com",role:"UI Designer",status:"Offline"},
    {id:12,name:"Ananya Roy",email:"ananya@mail.com",role:"Project Manager",status:"Active"},
    {id:13,name:"Dev Malhotra",email:"dev@mail.com",role:"Backend",status:"Pending"},
    {id:14,name:"Isha Kapoor",email:"isha@mail.com",role:"UI / UX",status:"Active"},
    {id:15,name:"Karan Shah",email:"karan@mail.com",role:"Frontend",status:"Offline"},
    {id:16,name:"Tara Nair",email:"tara@mail.com",role:"UI Designer",status:"Active"},
    {id:17,name:"Aditya Bose",email:"aditya@mail.com",role:"Backend",status:"Pending"},
    {id:18,name:"Pooja Reddy",email:"pooja@mail.com",role:"Project Manager",status:"Active"},
    {id:19,name:"Sahil Gupta",email:"sahil@mail.com",role:"Frontend",status:"Offline"},
    {id:20,name:"Nisha Thomas",email:"nisha@mail.com",role:"UI / UX",status:"Active"}
  ];
  const pageSize = 3;
  let page = 1;
  let nextId = 21;
  let editingId = null;
  const selected = new Set();
  const rows = document.querySelector("#userRows");
  const search = document.querySelector("#searchInput");
  const filter = document.querySelector("#statusFilter");
  const selectAll = document.querySelector("#selectAll");
  const pageButtons = document.querySelector("#pageButtons");
  const resultCount = document.querySelector("#resultCount");
  const selectionBar = document.querySelector("#selectionBar");
  const selectionText = document.querySelector("#selectionText");
  const dialog = document.querySelector("#userDialog");
  const form = document.querySelector("#userForm");
  const toast = document.querySelector("#toast");
  let toastTimer;

  const initials = name => name.trim().split(/\s+/).slice(0,2).map(part => part[0]).join("").toUpperCase();
  const safe = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }
  function filteredUsers() {
    const query = search.value.trim().toLowerCase();
    const status = filter.value;
    return users.filter(user => {
      const matchesQuery = !query || [user.name,user.email,user.role,user.status,`#${String(user.id).padStart(3,"0")}`].some(value => value.toLowerCase().includes(query));
      return matchesQuery && (status === "All" || user.status === status);
    });
  }
  function render() {
    const filtered = filteredUsers();
    const totalPages = Math.max(1,Math.ceil(filtered.length/pageSize));
    if (page > totalPages) page = totalPages;
    const start = (page-1)*pageSize;
    const visible = filtered.slice(start,start+pageSize);
    rows.innerHTML = visible.map(user => {
      const id = `#${String(user.id).padStart(3,"0")}`;
      return `<tr data-id="${user.id}">
        <td class="check-cell"><input class="row-check" type="checkbox" aria-label="Select ${safe(user.name)}" ${selected.has(user.id)?"checked":""}></td>
        <td><div class="user-cell"><span class="avatar">${safe(initials(user.name))}</span><span class="user-meta"><strong>${safe(user.name)}</strong><small>${safe(user.email)}</small></span></div></td>
        <td>${safe(user.role)}</td>
        <td><span class="status ${user.status.toLowerCase()}">${safe(user.status)}</span></td>
        <td class="action-wrap"><button class="action-btn" type="button" aria-label="Actions for ${safe(user.name)}" aria-expanded="false">···</button>
          <div class="action-menu" hidden><button type="button" data-action="edit">Edit</button><button type="button" class="delete-action" data-action="delete">Delete</button></div>
        </td></tr>`;
    }).join("");
    resultCount.textContent = filtered.length ? `Showing ${start+1}-${start+visible.length} of ${filtered.length} Users` : "Showing 0 of 0 Users";
    pageButtons.innerHTML = Array.from({length:totalPages},(_,i)=>`<button type="button" data-page="${i+1}" class="${page===i+1?"active":""}" aria-label="Page ${i+1}" ${page===i+1?'aria-current="page"':""}>${i+1}</button>`).join("");
    document.querySelector("#prevPage").disabled = page <= 1;
    document.querySelector("#nextPage").disabled = page >= totalPages;
    const allVisibleSelected = visible.length>0 && visible.every(user=>selected.has(user.id));
    selectAll.checked = allVisibleSelected;
    selectAll.indeterminate = visible.some(user=>selected.has(user.id)) && !allVisibleSelected;
    selectionBar.hidden = selected.size===0;
    selectionText.textContent = `${selected.size} selected`;
  }
  function openDialog(user=null) {
    editingId = user?.id ?? null;
    document.querySelector("#dialogTitle").textContent = user ? "Edit User" : "Add User";
    document.querySelector("#userName").value = user?.name ?? "";
    document.querySelector("#userEmail").value = user?.email ?? "";
    document.querySelector("#userRole").value = user?.role ?? "UI Designer";
    document.querySelector("#userStatus").value = user?.status ?? "Active";
    dialog.showModal();
    document.querySelector("#userName").focus();
  }
  function closeDialog() { dialog.close(); }
  document.querySelector("#addUserBtn").addEventListener("click",()=>openDialog());
  document.querySelector("#closeDialog").addEventListener("click",closeDialog);
  document.querySelector("#cancelDialog").addEventListener("click",closeDialog);
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (editingId!==null) {
      const user=users.find(item=>item.id===editingId);
      if(user) Object.assign(user,data);
      notify("User details updated");
    } else {
      users.push({id:nextId++,...data});
      notify("New user added");
    }
    page=1; closeDialog(); render();
  });
  search.addEventListener("input",()=>{page=1;render()});
  filter.addEventListener("change",()=>{page=1;render()});
  selectAll.addEventListener("change",()=>{
    const filtered=filteredUsers();
    const visible=filtered.slice((page-1)*pageSize,page*pageSize);
    visible.forEach(user=>selectAll.checked?selected.add(user.id):selected.delete(user.id));
    render();
  });
  rows.addEventListener("change",event=>{
    if(!event.target.matches(".row-check")) return;
    const id=Number(event.target.closest("tr").dataset.id);
    event.target.checked?selected.add(id):selected.delete(id);
    render();
  });
  rows.addEventListener("click",event=>{
    const actionButton=event.target.closest(".action-btn");
    if(actionButton){
      const menu=actionButton.nextElementSibling;
      const willOpen=menu.hidden;
      rows.querySelectorAll(".action-menu").forEach(item=>item.hidden=true);
      rows.querySelectorAll(".action-btn").forEach(item=>item.setAttribute("aria-expanded","false"));
      menu.hidden=!willOpen;
      actionButton.setAttribute("aria-expanded",String(willOpen));
      return;
    }
    const action=event.target.closest("[data-action]");
    if(!action) return;
    const row=action.closest("tr");
    const id=Number(row.dataset.id);
    const user=users.find(item=>item.id===id);
    if(action.dataset.action==="edit") openDialog(user);
    if(action.dataset.action==="delete"){
      if(confirm(`Delete ${user.name}?`)){
        const index=users.findIndex(item=>item.id===id);
        if(index>=0) users.splice(index,1);
        selected.delete(id);notify("User deleted");render();
      }
    }
  });
  document.addEventListener("click",event=>{
    if(!event.target.closest(".action-wrap")){
      rows.querySelectorAll(".action-menu").forEach(item=>item.hidden=true);
      rows.querySelectorAll(".action-btn").forEach(item=>item.setAttribute("aria-expanded","false"));
    }
  });
  pageButtons.addEventListener("click",event=>{
    const button=event.target.closest("[data-page]");
    if(button){page=Number(button.dataset.page);render()}
  });
  document.querySelector("#prevPage").addEventListener("click",()=>{page=Math.max(1,page-1);render()});
  document.querySelector("#nextPage").addEventListener("click",()=>{page++;render()});
  document.querySelector("#clearSelection").addEventListener("click",()=>{selected.clear();render()});
  render();
})();