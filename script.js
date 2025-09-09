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

