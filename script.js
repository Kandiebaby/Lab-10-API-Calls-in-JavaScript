const output = document.getElementById('output');
const updateOutput = document.getElementById('updateOutput');
const postOutput = document.getElementById('postOutput');

const showError = (message) => {
    output.innerHTML = `<p class="error">${message}</p>`;
};

//Get using fetch()
document.getElementById('fetchDataFetch').addEventListener('click', () => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
        .then(response => response.json())
        .then(data => {
            output.innerHTML = `<h3>${data.title}</h3><p>${data.body}</p>`;
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            output.innerHTML = 'Error fetching data';
        });
});

//Using XMLHttpRequest
document.getElementById('fetchDataXHR').addEventListener('click', () => {   
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts/2', true);
    xhr.onload = function() {
        if (xhr.status >= 200 && xhr.status < 300) {
            const data = JSON.parse(xhr.responseText);
            output.innerHTML =  `<h3>${data.title}</h3><p>${data.body}</p>`;
        } else {
            console.error('Error fetching data:', xhr.statusText);
            output.innerHTML = 'Error fetching data';
        }
    };
    xhr.onerror = function() {
        console.error('Network error');
        output.innerHTML = 'Network error';
    };
    xhr.send();
}); 


//Send data using Post
document.getElementById('postForm').addEventListener('submit', (event) => {
    event.preventDefault();     

    const title = document.getElementById('title').value;
    const body = document.getElementById('body').value;
    if (!title || !body) {
        postOutput.innerHTML = 'Please fill in all fields';     
        return;
    }

   

    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, body, userId: 1 }) // Adding userId for demonstration
    })
    .then(response => {
     if (!response.ok) {
        throw new Error('Server error: ' + response.status);
        }
        return response.json();
    })
    .then(data => {
        updateOutput.innerHTML = `
        <p>ID: ${data.id}</p>
        <p>Title: ${data.title}</p>
        <p>Body: ${data.body}</p>
        `;
        
    })
    .catch(error => {
        console.error('Error posting data:', error);
        output.innerHTML = 'Error posting data';
    });
});


//Update data using PUT
document.getElementById('updateForm').addEventListener('submit', (event) => {
    event.preventDefault();
    
    const postId = document.getElementById('postId').value;
    const updateTitle = document.getElementById('updateTitle').value;
    const updateBody = document.getElementById('updateBody').value;

    if (!postId || !updateTitle || !updateBody) {
        document.getElementById('updateOutput').innerHTML = 'Please fill in all fields';
        return;
    }

    const data = {
        title: updateTitle,
        body: updateBody
    };

  const xhr = new XMLHttpRequest();
    xhr.open('PUT', `https://jsonplaceholder.typicode.com/posts/${postId}`, true);
     xhr.setRequestHeader('Content-Type', 'application/json');       
    
     xhr.onload = function() {
        if (xhr.status >= 200 && xhr.status < 300) {
            const responseData = JSON.parse(xhr.responseText);
            output.innerHTML = `
            <h3>Post Updated</h3>
            <p>ID: ${responseData.id}</p>
            <p>Title: ${responseData.title}</p>
            <p>Body: ${responseData.body}</p>
            `;
            document.getElementById('updateOutput').innerHTML = 'Post updated successfully';
        } else {
            console.error('Error updating post:', xhr.statusText);
            updateOutput.innerHTML = 'Error updating post';
        }
    };          
    xhr.onerror = function() {
        console.error('Network error');
        updateOutput.innerHTML = 'Network error';
    };  
    xhr.send(JSON.stringify(data));
});

