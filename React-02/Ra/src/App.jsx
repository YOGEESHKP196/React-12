import User from './User.jsx';
function App(){
  const user = {
    name: "Script",
    course:["py","js","react"],
    email:"abc@gmail.com",
    username:"script kiddie"
  }
    return(
      <>
      <h1>Welcome to Home</h1>
      <User user_info={user}/>
      </>
    );
}
export default App;