import React from 'react'

// // this is traditional way ( no destructuring )
// export default function PropsEx(props) {
//   return (
//     <div>
//       <p >Hello {props.name}! and your {props.age} years old.</p>
//     </div>
//   )
// }

//2. Destructuring inside the function body
export default function PropsEx(Props) {
    const {Name , age } = Props
  return (
    <div> 
      <p >Hello {Name}! and your {age} years old.</p>
    </div>
  )
}

// 3. Destructuring directly in the function parameter
// export default function PropsEx( {name , age }) {
//   return (
//     <div>
//       <p >Hello {name}! and your {age} years old.</p>
//     </div>
//   )
// }
