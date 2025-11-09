// Style your components here

import styled from 'styled-components'

export const Div = styled.div`
    padding:100px;
    display:flex;
    justify-content: space-between;
    flex-direction:row;
`

export const Select = styled.select`
    width:200px;
`
export const Button = styled.button`
    padding:10px 40px 10px 30px;
    background-color:#0b69ff;
    color:#ffffff;
    border:0px solid;
    border-radius:10px;
`
export const MemeGenerator1 = styled.div`
    background-image:url(${prop => prop.isSubmited.imgUrl});
    hight:400px; 
    width:400px;
    background-size: cover;     
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center; 
    color:white;
`

export const Heading = styled.p`
    font-size:${prop => prop.fontSize}px;
    text-align:center;
`
