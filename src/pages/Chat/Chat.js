
import React, { useContext, useEffect, useState } from 'react';
import Header from "../Frontend/components/Header";
import Footer from "../Frontend/components/Footer";
import { AuthContext } from '../../context/AuthContext';
import { addDoc, collection, serverTimestamp, onSnapshot, query, deleteDoc, orderBy, doc } from 'firebase/firestore';
import { auth, firestore } from '../../config/firebase';

export default function Chat() {
  const { user } = useContext(AuthContext);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [deleteButtonVisible, setDeleteButtonVisible] = useState(null);

  const messagesRef = collection(firestore, "messages");

  useEffect(() => {
    const queryMessages = query(messagesRef, orderBy("createdAt"));
    const unsubscribe = onSnapshot(queryMessages, (snapshot) => {
      let messages = [];
      snapshot.forEach((doc) => {
        messages.push({ ...doc.data(), id: doc.id });
      });
      setMessages(messages);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newMessage === "") return;

    await addDoc(messagesRef, {
      text: newMessage,
      createdAt: serverTimestamp(),
      user: auth.currentUser.displayName,
    });
    setNewMessage("");
  };

  const handleDelete = async (messageId) => {
    try {
      await deleteDoc(doc(firestore, "messages", messageId));
    } catch (error) {
      console.error("Error deleting message:", error);
    }
  };

  return (
    <>
      <Header />
      <main>
        <div className="chat">
          <div className='container-fluid'>
            <div className='row'>
              <div className='col'>
                <div className='row bg-dark text-warning'>
                  <div className='col'>
                    <h5 className='text-center'>{user.displayName.toUpperCase()}</h5>
                  </div>
                </div>

                <div className='row chatArea mb-5'>
                  <div className='col'>
                    {messages.map((message) => (
                      <div 
                        key={message.id} 
                        style={message.user === user.displayName ? { textAlign: 'left' } : { textAlign: 'right' }} 
                        onMouseEnter={() => setDeleteButtonVisible(message.id)}
                        onMouseLeave={() => setDeleteButtonVisible(null)}
                      >
                        <p className=" mb-0 ">{message.text}</p>
                        <div className='mt-0'>
                          <b><small className='messageStyle'>{message.user}</small></b>
                          {deleteButtonVisible === message.id && message.user === user.displayName && (
                            <div className="dropdown" style={{ display: 'inline-block' }}>
                              <button className="btn btn-sm btn-danger dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">
                                Delete
                              </button>
                              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                                <li><button className="dropdown-item " onClick={() => handleDelete(message.id)}>Confirm Delete</button></li>
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <form onSubmit={handleSubmit} className=''>
                  <div className='row gx-0'>
                    <div className='col-sm-10 col-lg-11'>
                      <input className='form-control' placeholder='Type message here....' onChange={(e) => setNewMessage(e.target.value)} value={newMessage} />
                    </div>
                    <div className='col-sm-2 col-lg-1'>
                      <button type='submit' className='btn btn-success w-100'>Send</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
