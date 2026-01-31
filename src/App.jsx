import React, { Component } from 'react';
import './App.css';
import CourseCard from './Coursecard';


export default class App extends Component {
  constructor(){
    super();
    this.state = {courses:[
      {name:"Data Structure and Algorithm",duration:"40hrs", price:"RS.100",img:"1.jpg"},
      {name:"Java Programming",duration:"30hrs", price:"RS.180",img:"2.jpg"},
      {name:"React JS",duration:"40hrs", price:"RS.120",img:"3.jpg"},
      {name:"Machine Learning",duration:"35hrs", price:"RS.200",img:"4.jpg"},
    ]};
  }
  render() {
    const{courses} = this.state;
    return (
      <div>
        <div className='app'>
          <div className='header'>Course Catalog - 2500032187 - Shivam</div>
          <div className='section'>
            {courses.map((data)=>(
              <CourseCard data = {data} />
            ))}
          </div>
          <div className='footer'>Copyright @2026. All Rights Reserved. Nishant KLU</div>
        </div>
      </div>
    )
  }
}