document.addEventListener('DOMContentLoaded', function() {
    const assistant = document.getElementById('ai-assistant');
    const header = document.getElementById('ai-header');
    const content = document.getElementById('ai-content');
    const messages = document.getElementById('ai-messages');
    const input = document.getElementById('ai-text');
    const sendBtn = document.getElementById('ai-send');
    
    // Toggle chat visibility
    header.addEventListener('click', function() {
        content.style.display = content.style.display === 'block' ? 'none' : 'block';
    });
    
    // Send message on button click or Enter key
    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') sendMessage();
    });
    
    function sendMessage() {
        const userMessage = input.value.trim();
        if (!userMessage) return;
        
        // Add user message to chat
        addMessage(userMessage, 'user');
        input.value = '';
        
        // Simulate typing indicator
        const typingIndicator = addMessage('Cosy is typing...', 'bot');
        
        // Simulate delay for "thinking"
        setTimeout(() => {
            // Remove typing indicator
            messages.removeChild(typingIndicator);
            
            // Get and display bot response
            const botResponse = getBotResponse(userMessage);
            addMessage(botResponse, 'bot');
            
            // Scroll to bottom
            messages.scrollTop = messages.scrollHeight;
        }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
    }
    
    function addMessage(text, sender) {
        const message = document.createElement('div');
        message.classList.add('message');
        message.classList.add(sender + '-message');
        message.textContent = text;
        messages.appendChild(message);
        
        // Scroll to bottom
        messages.scrollTop = messages.scrollHeight;
        
        return message;
    }
    
    function getBotResponse(userMessage) {
        // Convert user message to lowercase for easier matching
        const msg = userMessage.toLowerCase();
        
        // Knowledge base for air conditioners
        const knowledge = {
            greetings: ["Hello! How can I assist you with your air conditioning needs today?",
                       "Hi there! What questions do you have about our air conditioners?"],
            
            products: ["We offer a wide range of energy-efficient air conditioners including split systems, window units, and portable ACs. Our latest models feature smart controls and ultra-quiet operation.",
                      "Our product lineup includes inverter technology air conditioners that save up to 40% on energy costs compared to conventional models."],
            
            installation: ["Professional installation typically takes 3-6 hours depending on the unit type. All our installers are certified technicians.",
                          "We recommend professional installation to ensure optimal performance and maintain your warranty coverage."],
            
            maintenance: ["For best performance, clean or replace filters every 1-2 months. Annual professional servicing is recommended.",
                         "Regular maintenance includes cleaning filters, checking refrigerant levels, and inspecting electrical components."],
            
            troubleshooting: ["If your AC isn't cooling properly, first check the filters and thermostat settings. If issues persist, contact our support team.",
                             "Common issues often relate to dirty filters, thermostat settings, or power supply. We can schedule a technician if needed."],
            
            warranty: ["Our standard warranty is 5 years on compressors and 1 year on other parts. Extended warranties are available for purchase.",
                      "Warranty coverage requires professional installation and annual maintenance by certified technicians."],
            
            pricing: ["Prices range from $500 for basic models to $3000 for premium smart systems with advanced features. We offer financing options.",
                      "Our pricing is competitive and reflects the energy efficiency and features of each model. Check our website for current promotions."],
            
            efficiency: ["Our ENERGY STAR® certified models use 25-50% less energy than standard models, saving you money on utility bills.",
                        "Look for units with high SEER (Seasonal Energy Efficiency Ratio) ratings for maximum efficiency."],
            
            sizing: ["The right size depends on your room dimensions, insulation, and climate. Our calculator can help determine the perfect BTU capacity.",
                    "Oversized units cycle on/off too frequently, while undersized units run constantly. We can help you find the Goldilocks size!"],
            
            default: ["I'm not sure I understand. Could you rephrase your question about air conditioners?",
                      "I specialize in air conditioning information. Could you ask about our products, installation, or maintenance?",
                      "I'm still learning! Try asking about our air conditioner models, pricing, or efficiency ratings."]
        };
        
        // Determine which response to use
        if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) {
            return randomResponse(knowledge.greetings);
        } else if (msg.includes('product') || msg.includes('model') || msg.includes('type')) {
            return randomResponse(knowledge.products);
        } else if (msg.includes('install') || msg.includes('set up')) {
            return randomResponse(knowledge.installation);
        } else if (msg.includes('maintain') || msg.includes('clean') || msg.includes('service')) {
            return randomResponse(knowledge.maintenance);
        } else if (msg.includes('problem') || msg.includes('issue') || msg.includes('not working')) {
            return randomResponse(knowledge.troubleshooting);
        } else if (msg.includes('warranty') || msg.includes('guarantee')) {
            return randomResponse(knowledge.warranty);
        } else if (msg.includes('price') || msg.includes('cost') || msg.includes('how much')) {
            return randomResponse(knowledge.pricing);
        } else if (msg.includes('efficient') || msg.includes('save') || msg.includes('energy')) {
            return randomResponse(knowledge.efficiency);
        } else if (msg.includes('size') || msg.includes('big') || msg.includes('btu')) {
            return randomResponse(knowledge.sizing);
        } else {
            return randomResponse(knowledge.default);
        }
    }
    
    function randomResponse(responses) {
        return responses[Math.floor(Math.random() * responses.length)];
    }
});