
const guideSteps = [
    {
        target: "#a-title",
        title: "Sistema de Archivos Privados",
        description: "Bienvenido al sistema de administración de archivos del dominio. Desde aquí podrás gestionar tanto los archivos públicos como los privados. A diferencia del sistema de consulta pública, este módulo incorpora herramientas avanzadas para crear, modificar, eliminar, organizar y administrar archivos, según los permisos asociados a tu cuenta."
    },
    {
        target: "#ul_directory",
        title: "Directorio principal",
        description: "Este es el punto de partida para explorar la estructura de archivos del dominio. Haz clic sobre el directorio para desplegar su contenido y acceder a las carpetas disponibles."
    },
    {
        target: "#ul_directory",
        title: "Directorios públicos y privados",
        description: "El directorio principal se divide en dos espacios: archivospublicos y archivosprivados. El primero contiene recursos accesibles públicamente, mientras que el segundo está destinado al almacenamiento de archivos con acceso restringido. Despliega archivospublicos para continuar."
    },
    {
        target: "#ul_directory",
        title: "Exploración de archivos públicos",
        description: "Este directorio contiene los mismos recursos disponibles en el Sistema de Archivos Públicos. Para continuar con el recorrido, despliega la carpeta assets."
    },
    {
        target: "#ul_directory",
        title: "Exploración de imágenes",
        description: "Dentro de assets encontrarás la carpeta img, que contiene recursos gráficos utilizados por el sitio web y otros servicios del dominio. Selecciónala para continuar."
    },
    {
        target: "#dv-botonera",
        title: "Acciones sobre carpetas",
        description: "Al seleccionar una carpeta se habilitarán distintas herramientas de administración, como eliminar, renombrar, descargar o crear nuevos elementos. Estas operaciones pueden afectar el funcionamiento de sitios web y aplicaciones que dependen de determinadas rutas y archivos. Evita realizar modificaciones sin autorización y conocimiento técnico. Por ejemplo, eliminar o renombrar el archivo logo.png podría provocar que el sitio web deje de mostrar correctamente su logotipo."
    },
    {
        target: "#btn-delete",
        title: "Eliminar carpeta",
        description: "Esta acción elimina la carpeta seleccionada junto con todos los archivos y subcarpetas que contiene. Es una operación crítica que puede provocar la pérdida irreversible de información y afectar servicios que dependan de esos recursos. Ejecútala únicamente con autorización administrativa, previa verificación de su contenido y disponibilidad de respaldos."
    },
    {
        target: "#a-download-folder",
        title: "Descargar carpeta",
        description: "Esta opción permite descargar el contenido completo de una carpeta mediante un archivo comprimido en formato ZIP. Ten presente que las carpetas con gran cantidad de archivos o volumen de información pueden generar un consumo considerable de recursos del servidor. Utiliza esta función de manera responsable para evitar afectar el rendimiento general del sistema."
    },
    {
        target: "#btn-rename",
        title: "Renombrar carpeta",
        description: "Permite modificar el nombre de la carpeta seleccionada. Ten precaución: algunos sitios web y aplicaciones utilizan rutas específicas para localizar sus recursos. Cambiar el nombre de una carpeta puede interrumpir su funcionamiento si existen referencias asociadas a su ubicación original. Realiza esta operación únicamente cuando conozcas sus dependencias y tengas la autorización correspondiente."
    },
    {
        target: "#dv-new",
        title: "Crear archivos y carpetas",
        description: "Desde esta opción podrás crear nuevas carpetas o incorporar archivos al directorio seleccionado. Verifica que estés trabajando en la ubicación correcta y utiliza nombres descriptivos que faciliten la organización y posterior identificación de los recursos."
    },
    {
        target: "#btn-close",
        title: "Cerrar carpeta",
        description: "Utiliza esta opción para cerrar la carpeta o finalizar su visualización actual y regresar a la navegación del directorio."
    },
    {
        target: "#fileupload",
        title: "Cargar archivos",
        description: "Utiliza esta sección para incorporar nuevos archivos a la carpeta seleccionada. Puedes hacer clic para elegir archivos desde tu dispositivo o simplemente arrastrarlos y soltarlos directamente en esta área para iniciar la carga."
    },
    {
        target: "#ul_directory",
        title: "Seleccionar un archivo",
        description: "Ahora selecciona un archivo dentro del directorio. Si es posible, elige una imagen de la carpeta img para conocer las acciones disponibles y continuar con el recorrido."
    },
    {
        target: "#dv-botonera",
        title: "Acciones disponibles para archivos",
        description: "Al seleccionar un archivo se habilitarán las herramientas correspondientes a su tipo y ubicación. Podrás acceder a opciones como visualizar, descargar, eliminar, renombrar o reubicar el recurso, según los permisos disponibles."
    },
    {
        target: "#btn-relocate",
        title: "Reubicar archivos",
        description: "Esta función permite cambiar la ubicación de un archivo y trasladarlo a otra carpeta dentro del mismo espacio de almacenamiento, público o privado. Utilízala con precaución: algunos archivos son utilizados directamente por sitios web o aplicaciones y deben conservar su ubicación original. El sistema no permite trasladar archivos directamente entre los directorios públicos y privados. Si necesitas realizar ese cambio, deberás descargar el archivo y cargarlo nuevamente en el directorio de destino, verificando previamente sus permisos y dependencias."
    },
    {
        target: "#dv-file",
        title: "Visualización del contenido",
        description: "En esta sección podrás consultar directamente el contenido de los archivos compatibles, sin necesidad de descargarlos. La disponibilidad de visualización dependerá del formato y tipo de archivo seleccionado."
    },
    {
        target: "#btn-guide",
        title: "Ayuda y recorrido guiado",
        description: "Puedes volver a iniciar este recorrido cuando lo necesites. Utiliza esta opción para repasar las herramientas de administración y recordar las precauciones necesarias al gestionar los archivos del dominio."
    }
];
