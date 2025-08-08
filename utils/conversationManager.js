// Shared conversation tracking for both slash commands and prefix commands
const activeChats = {}; // user_id: last_message_time

class ConversationManager {
    startConversation(userId) {
        activeChats[userId] = Date.now();
        console.log(`Started conversation tracking for user ${userId}`);
    }
    
    updateConversation(userId) {
        activeChats[userId] = Date.now();
        console.log(`Updated conversation timestamp for user ${userId}`);
    }
    
    endConversation(userId) {
        delete activeChats[userId];
        console.log(`Ended conversation for user ${userId}`);
    }
    
    isInConversation(userId) {
        return userId in activeChats;
    }
    
    getActiveChats() {
        return activeChats;
    }
    
    cleanupOldConversations() {
        // Clean up old conversations (after 10 minutes of inactivity)
        const now = Date.now();
        const tenMinutesAgo = now - (10 * 60 * 1000);
        
        Object.keys(activeChats).forEach(id => {
            if (activeChats[id] < tenMinutesAgo) {
                delete activeChats[id];
                console.log(`Auto-ended conversation for user ${id} due to inactivity`);
            }
        });
    }
}

module.exports = new ConversationManager();