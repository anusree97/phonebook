const apiURL = 'https://jsonplaceholder.typicode.com/users';


// Add Contact
document.getElementById('addcontact').addEventListener('click', async () => {
    const name = document.getElementById('contact').value;
    const phone = document.getElementById('phone').value;

    const response = await fetch(apiURL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, phone})
    });

    const newContact = await response.json();
    console.log('Added:', newContact);
    alert('Contact added!');

    
    // Display contact immediately
    const list = document.getElementById('contactlist');
    
    const li = document.createElement('li');
    li.textContent = `${newContact.name} - ${newContact.phone}`;
    list.appendChild(li);

// Edit button
const editBtn=document.createElement("button")
editBtn.textContent="Edit"
editBtn.className="btn btn-warning btn-sm ms-2"
li.appendChild(editBtn)
list.appendChild(li)
editBtn.addEventListener("click",(e)=>{
    e.stopPropagation();
    const newCont=prompt("Edit your Contact",li.firstChild.textContent);
    if(newCont)li.firstChild.textContent=newCont;
})

// delete button 
    const delBtn = document.createElement("button")
    delBtn.textContent = "Delete"
    delBtn.className = "btn btn-danger btn-sm ms-2"
    li.appendChild(delBtn);
    list.appendChild(li);
    delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
    })





// delete all
 const deleteAllBtn=document.getElementById('deleteAll');

deleteAllBtn.addEventListener("click",()=>{
    list.innerHTML="";
});



});

// View All Contacts
document.getElementById('viewall').addEventListener('click', async () => {
    const response = await fetch(apiURL);
    const contacts = await response.json();

    const list = document.getElementById('contactlist');
    list.innerHTML = '';
    contacts.forEach(c => {
        const li = document.createElement('li');
        li.textContent = `${c.name} - ${c.phone}`;
        list.appendChild(li);
    });
});

    