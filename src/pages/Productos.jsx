import { useEffect, useMemo, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import Item from "../components/Item";

const ITEMS_POR_PAGINA = 8;

function Productos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);

  useEffect(() => {
    const obtenerProductos = async () => {
      setCargando(true);
      setError("");
      try {
        const snapshot = await getDocs(collection(db, "productos"));
        const listaFirestore = snapshot.docs.map((documento) => ({
          ...documento.data(),
          id: documento.id,
        }));

        setProductos(listaFirestore);
      } catch (err) {
        console.error(err);
        setError("Hubo un error al cargar los productos.");
      } finally {
        setCargando(false);
      }
    };

    obtenerProductos();
  }, []);

  const productosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return productos;
    return productos.filter((prod) => {
      const nombre = String(prod.nombre || "").toLowerCase();
      const categoria = String(prod.categoria || "").toLowerCase();
      return nombre.includes(termino) || categoria.includes(termino);
    });
  }, [productos, busqueda]);

  const totalPaginas = Math.max(
    1,
    Math.ceil(productosFiltrados.length / ITEMS_POR_PAGINA)
  );
  const paginaSegura = Math.min(paginaActual, totalPaginas);
  const inicio = (paginaSegura - 1) * ITEMS_POR_PAGINA;
  const productosPaginados = productosFiltrados.slice(
    inicio,
    inicio + ITEMS_POR_PAGINA
  );

  const handleBusqueda = (e) => {
    setBusqueda(e.target.value);
    setPaginaActual(1);
  };

  return (
    <section className="page-container">
      <div className="catalog-header">
        <h2>Productos</h2>
        <input
          type="search"
          className="search-input"
          placeholder="Buscar por nombre o categoría..."
          value={busqueda}
          onChange={handleBusqueda}
          aria-label="Buscar productos"
        />
      </div>

      {cargando && <p className="status-msg">Cargando productos...</p>}
      {!cargando && error && <p className="error-msg">{error}</p>}

      {!cargando && !error && productosPaginados.length === 0 && (
        <p className="status-msg">No se encontraron productos.</p>
      )}

      {!cargando && !error && productosPaginados.length > 0 && (
        <>
          <div className="productos">
            {productosPaginados.map((producto) => (
              <Item key={producto.id} producto={producto} />
            ))}
          </div>

          {totalPaginas > 1 && (
            <div className="pagination">
              <button
                type="button"
                className="btn-secondary"
                disabled={paginaSegura === 1}
                onClick={() => setPaginaActual((prev) => Math.max(1, prev - 1))}
              >
                Anterior
              </button>
              <span>
                Página {paginaSegura} de {totalPaginas}
              </span>
              <button
                type="button"
                className="btn-secondary"
                disabled={paginaSegura === totalPaginas}
                onClick={() =>
                  setPaginaActual((prev) => Math.min(totalPaginas, prev + 1))
                }
              >
                Siguiente
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Productos;
