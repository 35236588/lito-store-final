import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase/config";
import Layout from "./components/Layout";
import RutaAdmin from "./components/RutaAdmin";
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import ProductoDetalle from "./pages/ProductoDetalle";
import Carrito from "./pages/Carrito";
import Login from "./pages/Login";

function AdminPanel() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [imagen, setImagen] = useState("");
  const [productos, setProductos] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [eliminandoId, setEliminandoId] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const cargarProductos = useCallback(async () => {
    setCargando(true);
    setError("");
    try {
      const querySnapshot = await getDocs(collection(db, "productos"));
      const lista = querySnapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data(),
      }));
      setProductos(lista);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar los productos desde Firebase.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarProductos();
  }, [cargarProductos]);

  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setCategoria("");
    setImagen("");
    setEditandoId(null);
  };

  const guardarProducto = async (e) => {
    e.preventDefault();
    setMensaje("");
    setError("");

    const nombreLimpio = nombre.trim();
    const precioNumero = Number(precio);

    if (!nombreLimpio) {
      setError("El nombre del producto es obligatorio.");
      return;
    }
    if (Number.isNaN(precioNumero) || precioNumero <= 0) {
      setError("El precio debe ser mayor que cero.");
      return;
    }

    const datosProducto = {
      nombre: nombreLimpio,
      precio: precioNumero,
      categoria: categoria.trim() || "General",
      imagen: imagen.trim(),
    };

    setGuardando(true);
    try {
      if (editandoId) {
        await updateDoc(doc(db, "productos", editandoId), datosProducto);
        setMensaje("¡Producto actualizado!");
      } else {
        await addDoc(collection(db, "productos"), datosProducto);
        setMensaje("¡Producto guardado!");
      }
      limpiarFormulario();
      await cargarProductos();
    } catch (err) {
      console.error(err);
      setError("Hubo un error al guardar el producto.");
    } finally {
      setGuardando(false);
    }
  };

  const empezarEditar = (prod) => {
    setEditandoId(prod.id);
    setNombre(prod.nombre || "");
    setPrecio(prod.precio ?? "");
    setCategoria(prod.categoria || "");
    setImagen(prod.imagen || "");
    setMensaje("");
    setError("");
  };

  const eliminarProducto = async (prod) => {
    const confirmado = window.confirm(
      `¿Seguro que deseas eliminar "${prod.nombre}"?`
    );
    if (!confirmado) return;

    setMensaje("");
    setError("");
    setEliminandoId(prod.id);
    try {
      await deleteDoc(doc(db, "productos", prod.id));
      setMensaje("Producto eliminado.");
      await cargarProductos();
    } catch (err) {
      console.error(err);
      setError("No se pudo eliminar el producto.");
    } finally {
      setEliminandoId(null);
    }
  };

  return (
    <section className="page-container admin-panel">
      <h2>Panel de Administración - Lito Store</h2>

      <form className="admin-form" onSubmit={guardarProducto}>
        <h3>{editandoId ? "Editar producto" : "Agregar producto"}</h3>

        {mensaje && <p className="success-msg">{mensaje}</p>}
        {error && <p className="error-msg">{error}</p>}

        <div className="form-grid">
          <div>
            <label htmlFor="prod-nombre">Nombre *</label>
            <input
              id="prod-nombre"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej: Perfume Dior Sauvage"
            />
          </div>

          <div>
            <label htmlFor="prod-precio">Precio *</label>
            <input
              id="prod-precio"
              type="number"
              step="0.01"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              placeholder="Ej: 180000"
            />
          </div>

          <div>
            <label htmlFor="prod-categoria">Categoría</label>
            <input
              id="prod-categoria"
              type="text"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              placeholder="Ej: Perfumes"
            />
          </div>

          <div>
            <label htmlFor="prod-imagen">URL de imagen (opcional)</label>
            <input
              id="prod-imagen"
              type="text"
              value={imagen}
              onChange={(e) => setImagen(e.target.value)}
              placeholder="https://..."
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={guardando}>
            {guardando
              ? "Guardando..."
              : editandoId
              ? "Actualizar producto"
              : "Guardar producto"}
          </button>
          {editandoId && (
            <button
              type="button"
              className="btn-secondary"
              onClick={limpiarFormulario}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="admin-list">
        <h3>Productos cargados ({productos.length})</h3>
        {cargando && <p className="status-msg">Cargando productos...</p>}
        {!cargando && productos.length === 0 && (
          <p className="status-msg">No hay productos cargados todavía.</p>
        )}

        <div className="admin-items">
          {productos.map((prod) => (
            <div key={prod.id} className="admin-row">
              <div>
                <strong>{prod.nombre}</strong>
                <span className="muted">
                  {" "}
                  — ${Number(prod.precio).toLocaleString("es-AR")}
                </span>
              </div>
              <div className="row-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => empezarEditar(prod)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="btn-danger-sm"
                  disabled={eliminandoId === prod.id}
                  onClick={() => eliminarProducto(prod)}
                >
                  {eliminandoId === prod.id ? "Eliminando..." : "Eliminar"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/producto/:id" element={<ProductoDetalle />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <RutaAdmin>
                <AdminPanel />
              </RutaAdmin>
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;