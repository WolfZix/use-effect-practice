import React, { useState, useEffect } from 'react'

function MyComponent() {
    //============ BASICS ===================//
    // const [count, setCount] = useState(0)
    // const [color, setColor] = useState("green")

    // function addCount() {
    //     setCount(c => c + 1);
    // }

    // useEffect(() => {
    //     document.title = `Count: ${count} ${color}`;
    // }, [count, color])

    // function subtractCount() {
    //     setCount(c => c - 1);
    // }

    // function changeColor() {
    //     setColor(c => c === "green" ? "red" : "green")
    // }

    // return (
    //     <>
    //         <p style={{ color: color }}>Count: {count}</p>
    //         <button onClick={addCount}>Add</button>
    //         <button onClick={subtractCount}>Subtract</button><br />
    //         <button onClick={changeColor}>Change color</button>
    //     </>
    // )

    //============ MORE ADVANCED ===================//
    const [width, setWidth] = useState(window.innerWidth)
    const [height, setHeight] = useState(window.innerHeight)

    useEffect(() => {
        window.addEventListener('resize', handleResize);
        console.log("ADDED");

        return () => {
            window.removeEventListener('resize', handleResize);
            console.log("REMOVED");
        }
    }, [])

    function handleResize() {
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }

    useEffect(() => {
        document.title = `Size: ${width} x ${height}`;
    }, [width, height])

    return (
        <>
            <p>Window width: {width}px</p>
            <p>Window height: {height}px</p>
        </>
    )
}

export default MyComponent