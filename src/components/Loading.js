import React, { Component } from 'react'
import loadingImage from "./loading.gif";
export default class Loading extends Component {
  render() {
    return (
      <div className='text-center'>
        <img src={loadingImage} alt="loading..." />
      </div>
    )
  }
}
