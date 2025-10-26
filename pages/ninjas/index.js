import Link from "next/link";

export const getStaticProps = async ()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  const data = await res.json();
  return{
    props:{ninjas:data}
  }
}

function ninjas({ninjas}) {
  return (
    <div>
All Ninjas      {ninjas.map(ninja=>(
        <Link href={'/ninjas/' + ninja.id} key={ninja.id}> 
          <h3>{ninja.name}</h3>
        </Link>
      ))}
    </div>
  )
}

export default ninjas
