function Profile({
  imageId,name,profession,awards,discovery,imageSize=70
}){
  return(
    <section className="profile">
      <h2>{name}</h2>
      <img 
       className="avatar"
       src={getImageUrl(imageId)}
        alt={name}
        width={imageSize}
        height={imageSize}
      />
        <ul>
        <li><b>Profession:</b> {profession}</li>
        <li>
          <b>Awards: {awards.length} </b>
          ({awards.join(', ')})
        </li>
        <li>
          <b>Discovered: </b>
          {discovery}
        </li>
      </ul>
    </section>
  )
}
// JSx and react are not same jsx is an extension while react is an javascript library thaty uses vitual dom to update the wevsite quickly
//-------
export default function  Gallery(){//-----------gallery is parent component as it uses profile in side it 
  return(
     <div>
      <h1>Notable Scientists</h1>
      <Profile
        imageId="szV5sdG"//--------all these values passed in are props 
        name="Maria Skłodowska-Curie"
        profession="physicist and chemist"
        discovery="polonium (chemical element)"
        awards={[
          'Nobel Prize in Physics',
          'Nobel Prize in Chemistry',
          'Davy Medal',
          'Matteucci Medal'
        ]}
      />
      <Profile
        imageId='YfeOqp2'
        name='Katsuko Saruhashi'
        profession='geochemist'
        discovery="a method for measuring carbon dioxide in seawater"
        awards={[
          'Miyake Prize for geochemistry',
          'Tanaka Prize'
        ]}
      />
    </div>
  )
}