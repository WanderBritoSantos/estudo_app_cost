// import { useHistory} from 'react-router-dom' subistituido 
import { useNavigate } from 'react-router-dom'

import styles from './NewProject.module.css'

import ProjectForm from '../projects/ProjectForm'

function NewProject(){

  // const history = useHistory()
     const navigate = useNavigate()

   function createPost(project){

     //initialize cost and services
     project.cost = 0
     project.services=[]

     fetch("http://localhost:5000/projects",{
        method: 'POST',
        headers:{
          'content-type': 'application/json'
        },
        body: JSON.stringify(project),
     }).then((resp)=>resp.json())
       .then((data)=>{
        //redirect
        
        navigate('/projects',
          {state:{message:"Projeto criado com sucesso!"}})
     })
     .catch(err=>console.log(err))

   }

    return(
        <div className={styles.newproject_container}>
                <h1>Criar Projeto</h1>
                <p>Crie seu Projeto para depois adicionar os serviços</p>
                <ProjectForm handleSubimit={createPost} btnText="Criar Projeto" />
        </div>
    )
}

export default NewProject