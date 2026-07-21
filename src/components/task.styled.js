import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    justify-content: center;
`
export const TaskWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 30px;
    padding: 20px;
    width: 48%;
    border: 2px solid #8f866b;
    border-radius: 10px;
`
export const TaskInputBox = styled.div`
    display: flex;
    align-items: center;
    gap: 15px;
    padding-bottom: 20px;
`
export const TaskButton = styled.button`
    width: 85px;
    height: 25px;
    background-color: #c5b0fd;
    border: 1px solid #6c53b1de;
    border-radius: 5px;
    background-color: #9476e6b6;
`
export const TaskH1 = styled.h1`
    text-align: center;
    font-size: 25px;
    font-weight: 600;
    padding: 5px;
    width: 100%;
    border: 2px solid #6c53b1de;
    border-radius: 10px;
    background-color: #9476e6b6;
`
export const TaskBox = styled.div`
    font-size: 20px;
    font-weight: 500;
    margin-top: 20px;
    padding: 15px;
    width: 100%;
    border: 2px solid #539eb1de;
    border-radius: 10px;
    background-color: #76d0e6b6;
`
export const TaskItemLi = styled.li`
    display: flex;
    align-items: center;
    gap: 10px;
`
export const TaskText = styled.p`
    width: 100%;
    text-decoration: ${({ $done }) => $done ? 'line-through' : 'none'};
    border-radius: 5px;
    padding-bottom: 5px;
`