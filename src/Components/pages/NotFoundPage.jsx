import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from '../Common/NavBar';
import { AiFillFileUnknown } from "react-icons/ai";


const PageNotFound = () =>{
    return(
        <>
        <NavBar/>
        <div className="fw-bold p-3 text-center bg-color">
            <h1><AiFillFileUnknown /><br></br>
404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
        </div>
        </>
    );
};

export default PageNotFound
