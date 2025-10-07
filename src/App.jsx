import Alert from './Components/Alert';
import State from './Components/State';
import './App.css';
import Display from './Components/Display';
import User from './Components/User';
import Input from './Components/Input';
import Checkbox from './Components/Checkbox';
import Radio from './Components/Radio';
import Dropdown from './Components/Dropdown';
import Map from './Components/Map';
import Map2 from './Components/Map2';
import Array from './Components/Array_NesTed_Loop';

function App() {
  // const student = {
  //   name:"Rana Islam",
  //   subject: "Computer"
  // }
  // const student2 = {
  //   name:"Rakib Islam",
  //   subject: "Mechanical"
  // }
  // const userData = [
  //   {
  //     name: 'Rana Islam',
  //     age: 20,
  //     id:1,
  //     subject:'Computer'
  //   },
  //   {
  //     name: 'Rakib Islam',
  //     age: 19,
  //     id:2,
  //     subject:'Machanicel'
  //   },
  //   {
  //     name: 'Ruhul Islam',
  //     age: 22,
  //     id:3,
  //     subject:'Sivil'
  //   },
  //   {
  //     name: 'Ronir Islam',
  //     age: 25,
  //     id:4,
  //     subject:'RAC'
  //   },
  //   {
  //     name: 'Sonjit Islam',
  //     age: 24,
  //     id:5,
  //     subject:'textile'
  //   },
  //     {
  //     name: 'Ruhul Islam',
  //     age: 19,
  //     id:6,
  //     subject:'Sivil'
  //   },
  // ]
  
  return ( 
    <div>
      <Array/>
      {/* {
        userData.map((item) => (
          <div key={item.id}>
            <Map2 user = {item}/>
          </div>
        ))
      } */}

      {/* <Map/> */}
      {/* <Dropdown/>
      <Radio/> */}
      {/* <Checkbox/>
      <Alert/>
      <State/>
      <Display/>
      <User data = {student}/>
      <User data = {student2}/>
      <Input/> */}
    </div>

  )
}

export default App
