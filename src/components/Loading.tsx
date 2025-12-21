import React from 'react'
import Spinner from 'react-bootstrap/Spinner'
import './Loading.css'

export interface LoadingProps {
  message?: string
}

export const Loading = (props: LoadingProps) => (
  <span className='spinner' >
    <Spinner animation='border' variant='primary'/>
    {props.message || 'Loading...'}
  </span>
)

export default Loading
