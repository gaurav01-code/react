/*const element1 = React.createElement(
    'h1',
    {id: 'title'},
    "Hello, HCL Coders");*/
   // create dom
 //  const element3 = (<div>
 //   <h1>Hello</h1>
 //   <h2>Gaurav</h2>
 //  </div>)

 // wrap concept
// React.createElement("h1",null,"Hello, HCL Coders");
// React.createElement("h2",null,"how are you");
//const element3 = React.createElement(<div><
//h1>Hello</h1><h2>Gaurav</h2></div>);
//React component
//function App(name)
//{
//    return(
      //  <h1>Hello, HCL Coders {name}</h1>
//      <h2>Sum of {10+20}</h2>
 //   );
//const obj = App();
//}
//obj
//const age = 19;
//const element = <h1>hello, HCL Coders{age>18?"eligible":"not eligible"}</h1>
// logical expression
//const isLoggedIn = true;
//const element = <h1>hello, </h1>
//    Coder{isLogged In</h2>:Kindly sign in}</h2>
//</h1>

// more array concept
//const courses = ["html", "css", "javascript", "react"];
//const element = <ul>{courses}</ul>
//const element = (
//    <ul>
//        {courses.map((course,index))=><li
 ////           key={index}>{course}
 //           </li>)}
 //   </ul>
//)
// pass on technique
//function App(props)
//{
//    return(
  //      <h1>hello, hcl coders {props.name} {props.age} </h1>
 //   )
//}
//const element = <App name="Gaurav" age={22}>  </App>
//const element = <h1 id = "title">Hello, HCL Coders</h1>;
//console.log(element);
const obj = {backgroundColor: "orange", color: "white"}
const element = <h1 id = "title" className = "first" style =
{obj}>Hello hcl coders </h1>

const root = ReactDOM.createRoot(document.getElementById('root'));
 
// root.render(element3);
//root.render(App());
//root.render(<App></App>);
//root.render(<App/>);
root.render(element)