import Card from "./Card";
function User(props){
    return(
        <>
        <h2>User Information</h2>
        <h2>{props.user_info.name}</h2>
        <Card course={props.user_info.course} username={props.user_info.username}/>
        </>
    );
}
export default User;