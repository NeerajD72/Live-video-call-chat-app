import {Routes,Route} from 'react-router-dom'
import './App.css';
import Homepage from './pages/home';
import { SocketProvider } from './providers/Socket';
import RoomPage from './pages/room';
import { PeerProvider } from './providers/Peer';

function App() {
  return (
    <div className="App">
      <SocketProvider>
      <PeerProvider>
     <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/room/:roomid' element={<RoomPage/>}/>
     </Routes>
     </PeerProvider>
     </SocketProvider>
    </div>
  );
}

export default App;
