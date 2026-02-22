import React, { useState, useRef, useEffect } from 'react';

import { Send, Bot, User, LoaderCircle } from 'lucide-react';

const GeminiAssistant = () => {
  const [chatHistory, setChatHistory] = useState([]);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isLoading]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    const userMessage = { role: 'user', parts: [{ text: prompt }] };
    setChatHistory(prev => [...prev, userMessage]);
    setIsLoading(true);
    const currentPrompt = prompt; 
    setPrompt('');

    try {
      
      const response = await fetch('http://127.0.0.1:5000/ask-gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: currentPrompt }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      const modelMessage = { role: 'model', parts: [{ text: data.response }] };
      setChatHistory(prev => [...prev, modelMessage]);

    } catch (error) {
      console.error("API call to backend failed:", error);
      const errorMessage = { role: 'model', parts: [{ text: "Sorry, I'm having trouble connecting to the server." }] };
      setChatHistory(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  
  return (
    <div className="flex items-center justify-center h-[calc(100vh-63px)] rounded-lg bg-gray-50 ">
      <div className="w-full max-w-2xl h-[calc(100vh-63px)] flex flex-col bg-white rounded-lg shadow-xl border border-gray-200">
        <header className="bg-cyan-500 text-white p-4 rounded-t-lg">
          <h1 className="text-xl font-bold text-center">Consult With Me </h1>
        </header>

        <main className="flex-1 p-4 overflow-y-auto bg-cyan-100">
          {chatHistory.map((message, index) => (
            <div key={index} className={`flex items-start gap-3 my-4 ${message.role === 'user' ? 'justify-end' : ''}`}>
              {message.role === 'model' && (
                <div className="bg-cyan-500 p-2 rounded-full text-white">
                  <Bot size={20} />
                </div>
              )}
              <div 
                className={`p-3 rounded-lg max-w-lg ${
                  message.role === 'user' 
                    ? 'bg-cyan-500 text-white' 
                    : 'bg-white text-gray-800 border'
                }`}
              >
                <p style={{ whiteSpace: 'pre-wrap' }}>{message.parts[0].text}</p>
              </div>
               {message.role === 'user' && (
                <div className="bg-gray-700 p-2 rounded-full text-white">
                  <User size={20} />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3 my-4">
              <div className="bg-cyan-500 p-2 rounded-full text-white">
                <Bot size={20} />
              </div>
              <div className="p-3 rounded-lg bg-white text-gray-800 border flex items-center">
                <LoaderCircle size={20} className="animate-spin text-cyan-500 mr-2" />
                <span>Thinking...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </main>

        <footer className="p-4 border-t border-gray-200">
          <form onSubmit={handleSendMessage} className="flex items-center gap-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask me anything..."
              disabled={isLoading}
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-cyan-500 text-white p-3 rounded-lg hover:bg-cyan-600 disabled:bg-cyan-300 disabled:cursor-not-allowed"
            >
              <Send size={24} />
            </button>
          </form>
        </footer>
      </div>
    </div>
  )
};

export default GeminiAssistant;