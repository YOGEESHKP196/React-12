import './Card.css';
function Card({username, course}){
    return(
        <>
        <h3>Course Complited</h3>
        <div className="cardBox">
            <div className="cardUsername">
                <h1>{username}</h1>
            </div>
            <div className="cardCources">
                <ul>
                    {course.map((element,index)=>(
                        <li key={index}>{element}</li>
                    ))}
                </ul>
            </div>
        </div>
        </>
    );
}
export default Card;