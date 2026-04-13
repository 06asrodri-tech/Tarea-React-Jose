import { useState, useEffect } from 'react';

const PostsList = () => {
  // 1. Estado para guardar los posts
  const [posts, setPosts] = useState([]);
  // Extra: Estado para el cargando y errores
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. useEffect para consumir la API al montar el componente
  useEffect(() => {
    fetch('https://fakerapi.it/api/v1/texts?_quantity=10&_locale=es_ES')
      .then((response) => {
        if (!response.ok) throw new Error('Error al cargar los datos');
        return response.json();
      })
      .then((data) => {
        // Extra: Limitamos a los primeros 10
       setPosts(data.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []); // El arreglo vacío asegura que solo se ejecute una vez

  // 3. Renderización
  if (loading) return <div className="text-center mt-5">Cargando publicaciones...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
  <div className="posts-wrapper">
    <h2>Publicaciones Recientes</h2>

   <div className="spidey-grid">
  {posts.map((post) => {
    return (
      <div className="spidey-card" key={post.id}>
        <h5>{post.title}</h5>
        <p>{post.content}</p>
      </div>
    );
  })}
</div>
  </div>
);
};

export default PostsList;