export default function Home() {
  return (
    <section
      style={{
        minHeight:"80vh",
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center",
        textAlign:"center",
        padding:"40px"
      }}
    >

      <h1
        style={{
          fontSize:"56px",
          marginBottom:"20px"
        }}
      >
        Audi's Clan
      </h1>

      <h2
        style={{
          maxWidth:"800px",
          marginBottom:"25px",
          fontWeight:"400"
        }}
      >
        Transforming Properties Into Valuable Assets
      </h2>

      <p
        style={{
          marginBottom:"35px",
          color:"#666"
        }}
      >
        Hospitality • Property • Investment
      </p>

      <button
        style={{
          background:"#111",
          color:"#fff",
          padding:"15px 30px",
          border:"none",
          borderRadius:"8px",
          fontSize:"16px"
        }}
      >
        Explore Our Business
      </button>

    </section>
  );
}
