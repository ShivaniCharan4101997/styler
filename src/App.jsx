import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Footer from './components/Footer';

function App() {
    const ref = useRef(null);
    gsap.registerPlugin(useGSAP)

    useGSAP(()=>{

    })

    return (
        <div>

        {/*    footer*/}
            <Footer/>
        </div>
    );
}

export default App;