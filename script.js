// Chat Room JavaScript by Fazal Shaikh

class ChatRoom {
    constructor() {
        this.messages = [
            {
                id: 1,
                sender: 'John Smith',
                text: 'Hello everyone! How\'s your day going?',
                timestamp: '10:30 AM',
                avatar: 'JS',
                isOwn: false
            },
            {
                id: 2,
                sender: 'Fazal',
                text: 'Hi John! My day is going great, thanks for asking!',
                timestamp: '10:32 AM',
                avatar: 'FS',
                isOwn: true
            },
            {
                id: 3,
                sender: 'Robert Doe',
                text: 'Same here! Just finished a coding project.',
                timestamp: '10:33 AM',
                avatar: 'RD',
                isOwn: false
            },
            {
                id: 4,
                sender: 'John Smith',
                text: 'That\'s awesome! What did you build?',
                timestamp: '10:34 AM',
                avatar: 'JS',
                isOwn: false
            }
        ];
        
        this.currentUser = 'Fazal';
        this.currentChat = 'general';
        this.isConnected = false;
        
        this.initializeElements();
        this.bindEvents();
        this.connectToChat();
    }
    
    initializeElements() {
        this.messagesContainer = document.getElementById('messagesContainer');
        this.messageInput = document.getElementById('messageInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.currentUserEl = document.getElementById('currentUser');
        
        // Conversation elements
        this.conversations = document.querySelectorAll('.conversation');
    }
    
    bindEvents() {
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
        
        // Conversation switching
        this.conversations.forEach(conv => {
            conv.addEventListener('click', () => {
                const chatId = conv.dataset.chat;
                this.switchConversation(chatId);
            });
        });
    }
    
    connectToChat() {
        console.log("Chat Room by Fazal Shaikh - Connecting to chat server...");
        
        // Simulate connection process
        setTimeout(() => {
            this.isConnected = true;
            this.messageInput.disabled = false;
            this.sendBtn.disabled = false;
            
            // Add connection message
            this.addSystemMessage('Connected to chat server. Welcome to the chat room!');
        }, 1000);
    }
    
    sendMessage() {
        const text = this.messageInput.value.trim();
        if (!text || !this.isConnected) return;
        
        // Create new message
        const newMessage = {
            id: Date.now(),
            sender: this.currentUser,
            text: text,
            timestamp: this.getCurrentTime(),
            avatar: this.currentUser.substring(0, 2).toUpperCase(),
            isOwn: true
        };
        
        // Add to messages
        this.messages.push(newMessage);
        
        // Render message
        this.renderMessage(newMessage);
        
        // Clear input
        this.messageInput.value = '';
        
        // Simulate response after delay
        this.simulateResponse(text);
    }
    
    simulateResponse(originalMessage) {
        // Simulate other users responding
        setTimeout(() => {
            const responses = [
                "That's interesting!",
                "Tell me more about that.",
                "I agree with you.",
                "Thanks for sharing!",
                "How did you learn about that?",
                "I've heard about that before.",
                "That sounds great!",
                "Can you explain more?",
                "Interesting perspective!",
                "I didn't know that!"
            ];
            
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            const users = ['John Smith', 'Robert Doe', 'Tech Support'];
            const randomUser = users[Math.floor(Math.random() * users.length)];
            
            const responseMessage = {
                id: Date.now(),
                sender: randomUser,
                text: randomResponse,
                timestamp: this.getCurrentTime(),
                avatar: randomUser.split(' ').map(n => n[0]).join('').toUpperCase(),
                isOwn: false
            };
            
            this.messages.push(responseMessage);
            this.renderMessage(responseMessage);
        }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
    }
    
    renderMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${message.isOwn ? 'sent' : 'received'}`;
        
        messageDiv.innerHTML = `
            <div class="avatar-small">${message.avatar}</div>
            <div class="message-content">
                <div class="sender">${message.sender}</div>
                <div class="text">${message.text}</div>
                <div class="timestamp">${message.timestamp}</div>
            </div>
        `;
        
        this.messagesContainer.appendChild(messageDiv);
        
        // Scroll to bottom
        this.scrollToBottom();
    }
    
    addSystemMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message received';
        messageDiv.style.alignSelf = 'center';
        messageDiv.style.maxWidth = '100%';
        
        messageDiv.innerHTML = `
            <div class="message-content" style="background:#e3f2fd; border-radius:20px;">
                <div class="text" style="color:#1976d2; text-align:center;">${text}</div>
            </div>
        `;
        
        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    switchConversation(chatId) {
        // Update active conversation
        this.conversations.forEach(conv => {
            conv.classList.remove('active');
            if (conv.dataset.chat === chatId) {
                conv.classList.add('active');
            }
        });
        
        // Update chat header
        const chatNames = {
            'general': 'General Chat',
            'tech': 'Tech Talk',
            'random': 'Random'
        };
        
        document.querySelector('.chat-info h2').textContent = chatNames[chatId] || 'Chat Room';
        
        this.currentChat = chatId;
        
        // For demo purposes, we'll just show a message
        this.addSystemMessage(`Switched to ${chatNames[chatId]} room`);
    }
    
    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    
    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
}

// Initialize the chat room when the page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log("Chat Room by Fazal Shaikh DOM loaded");
    const chatRoom = new ChatRoom();
});