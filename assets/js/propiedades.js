const propiedadesVenta = [//lista de propiedades en venta
  { nombre: "Apartamento de lujo en zona exclusiva", src: "https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg", descripcion: "Apartamento de lujo en una exclusiva zona residencial.", ubicacion: "123 Luxury Lane, Prestige Suburb, CA 45678", habitaciones: 4, baños: 4, costo: 5000, smoke: false, pets: false },
  { nombre: "Apartamento acogedor en la montaña", src: "https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg", descripcion: "Apartamento acogedor con vistas impresionantes a la montaña.", ubicacion: "789 Mountain Road, Summit Peaks, CA 23456", habitaciones: 2, baños: 1, costo: 1200, smoke: true, pets: true },
  { nombre: "Penthouse con terraza panorámica", src: "https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg", descripcion: "Penthouse con terraza panorámica y vistas espectaculares.", ubicacion: "567 Skyline Avenue, Skyview City, CA 56789", habitaciones: 3, baños: 3, costo: 4500, smoke: false, pets: true },
  { nombre: "Casa familiar con jardín", src: "https://cdn.remax-prestige.com/images/houses/family-home.jpg", descripcion: "Amplia casa familiar con jardín y garaje doble.", ubicacion: "456 Greenway Blvd, Family Town, CA 32145", habitaciones: 5, baños: 3, costo: 3800, smoke: true, pets: true }
];

const propiedadesAlquiler = [ //lista de propiedades en alquiler
  { nombre: "Apartamento en el centro de la ciudad", src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=700&q=60", descripcion: "Apartamento céntrico, ideal para profesionales.", ubicacion: "123 Main Street, Anytown, CA 91234", habitaciones: 2, baños: 2, costo: 2000, smoke: false, pets: true },
  { nombre: "Apartamento luminoso con vista al mar", src: "https://images.unsplash.com/photo-1669071192880-0a94316e6e09?auto=format&fit=crop&w=1470&q=80", descripcion: "Apartamento con vista al mar y balcon amplio.", ubicacion: "456 Ocean Avenue, Seaside Town, CA 56789", habitaciones: 3, baños: 3, costo: 2500, smoke: true, pets: true },
  { nombre: "Condominio moderno en zona residencial", src: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1000&q=60", descripcion: "Condominio moderno en zona tranquila y segura.", ubicacion: "321 Calm Street, Peace City, CA 65432", habitaciones: 2, baños: 2, costo: 2200, smoke: false, pets: false },
  { nombre: "Loft minimalista cerca del parque", src: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1470&q=80", descripcion: "Loft moderno y luminoso, a pasos del parque principal.", ubicacion: "789 Park Lane, Downtown, CA 76543", habitaciones: 1, baños: 1, costo: 1300, smoke: true, pets: false }
];

function renderizarPropiedades(lista, contenedorId, limite = null) { //funcion para renderizar las propiedades en el contenedor especificado
  const contenedor = document.querySelector(contenedorId); //selecciona el contenedor donde se mostraran las propiedades
  if (!contenedor) return; //si no existe el contenedor, sale de la funcion
  contenedor.innerHTML = ""; //limpia el contenedor antes de agregar nuevas propiedades
  const propiedades = limite ? lista.slice(0, limite) : lista; //si se pasa un limite, se usa slice para limitar la cantidad de propiedades mostradas
  for (const propiedad of propiedades) { //mostrara las tarjetas de las propiedades en venta o alquiler
    const card = ` 
      <div class="col-md-4 mb-4">
        <div class="card">
          <img src="${propiedad.src}" class="card-img-top" alt="${propiedad.nombre}" />
          <div class="card-body">
            <h5 class="card-title">${propiedad.nombre}</h5>
            <p class="card-text">${propiedad.descripcion}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}</p>
            <p><i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones |
              <i class="fas fa-bath"></i> ${propiedad.baños} Baños</p>
            <p><i class="fas fa-dollar-sign"></i> ${propiedad.costo.toLocaleString()}</p>
            <p class="${propiedad.smoke ? "text-success" : "text-danger"}">
              <i class="fas ${propiedad.smoke ? "fa-smoking" : "fa-smoking-ban"}"></i>
              ${propiedad.smoke ? "Permitido fumar" : "No se permite fumar"}
            </p>
            <p class="${propiedad.pets ? "text-success" : "text-danger"}">
              <i class="fas ${propiedad.pets ? "fa-paw" : "fa-ban"}"></i>
              ${propiedad.pets ? "Mascotas permitidas" : "No se permiten mascotas"}
            </p>
          </div>
        </div>
      </div>`; //mostrara las tarjetas de las propiedades en venta o alquiler
    contenedor.innerHTML += card; //agrega la tarjeta al contenedor
  }
}
