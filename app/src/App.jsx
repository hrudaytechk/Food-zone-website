import React, { useEffect, useState } from "react";
import styled from "styled-components";
import SearchResult from "./components/SearchResults/SearchResult";
export const BASEURL= "http://localhost:9000"
function App() {  
  const [data,setdata]=useState(null)
  const[loading,setloading]=useState(false)
  const[error,seterror]=useState(null)
  const[filterdata,setfilterdata]=useState(null)
  const[selectedbtn,setselectedbtn]=useState("All")
useEffect(()=>{
const fetchfooddata= async()=>{
  setloading(true)
  try{
    const response= await fetch(BASEURL)
    const json=await response.json()
    setdata(json)
    setfilterdata(json)
    setloading(false)
}
catch(error){
seterror("unable to fetch the data")
}
}
fetchfooddata()

},[])
const searchfood=(e)=>{
const searchvalue=e.target.value
if(searchvalue===""){
setfilterdata(null)
}
const filter=data?.filter((food)=> food.name.toLowerCase().includes(searchvalue.toLowerCase()))
setfilterdata(filter)
setselectedbtn(type)
}


const filterfood=(type)=>{
if (type==="all"){
  setfilterdata(data)
setselectedbtn("all")
return}

const filter=data?.filter((food)=> food.type.toLowerCase().includes(type.toLowerCase()))
setfilterdata(filter)
setselectedbtn(type)
}
  const filterbtns=[{
name:"All",
type:"all"
  },
{
  name:"Breakfast",
type:"breakfast"
},
{name:"Lunch",
type:"lunch"
},

{name:"Dinner",
type:"dinner"
},]
if (error)return <div> error </div>
if (loading)return<div>loading...</div>
  return (
    <>
    <Maincontainer>
      <Topsection>
        <div className="logo">
          <img src="/logo.svg" alt="logo" />
        </div>
        <div className="searchbox">
          <input  onChange={searchfood} type="text" placeholder="Enter your food item" />
        </div>
      </Topsection>
      <Filtercontainer>

        {
          filterbtns.map((value)=>  <Button key={value.name} onClick={  ()=>filterfood(value.type)}> {value.name} </Button>)
        } 
       
        
      </Filtercontainer>
    </Maincontainer>
    <SearchResult data={filterdata}/>
    </>
  );
}

export default App;
export const Maincontainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
 
`;
const Topsection = styled.div`
  display: flex;
  justify-content: space-between;
  height: 140px;
  padding: 20px;
  align-items: center;
 
  .searchbox {
    input {
      background-color: transparent;
      border: 1px solid red;
      border-radius: 5px;
      height: 40px;
      font-size: 16px;
      width: 285px;
      color: white;
    }
  }

@media(0<width<600px) {
flex-direction: column;
height: 120px;
}
`;
const Filtercontainer = styled.section`

  display: flex;
  gap: 20px;
  align-items: center;
  justify-content: center;




`;

const Button = styled.button`
  background-color: red;
  color: white;
  border-radius: 5px;
  width: auto;
  font-size: 16px;
  border: none;
  padding: 6px 12px;

`;


