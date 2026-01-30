const API_URL = '/api/graphql';

async function fetchChats() {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `query { chat_table(order_by: {id: desc}) { id chat } }`
        })
    });
    const result = await response.json();
    if (result.data) renderChats(result.data.chat_table);
}

async function sendChat() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `mutation($chat: String!) { insert_chat_table_one(object: {chat: $chat}) { id chat } }`,
            variables: { chat: text }
        })
    });
    input.value = '';
    fetchChats();
}

async function deleteChat(id) {
    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `mutation($id: Int!) { delete_chat_table_by_pk(id: $id) { id } }`,
            variables: { id: id }
        })
    });
    fetchChats();
}

function renderChats(chats) {
    const list = document.getElementById('chatList');
    list.innerHTML = chats.map(c => `
        <div class="chat-item">
            <span>${c.chat}</span>
            <span class="delete-btn" onclick="deleteChat(${c.id})">Delete</span>
        </div>
    `).join('');
}

fetchChats();
// This runs the fetchChats function every 1000 milliseconds (1 second)
setInterval(fetchChats, 1000);