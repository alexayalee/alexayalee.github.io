document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById("loginBtn");

  // Cuando se hace clic en el icono 🔒
  loginBtn.addEventListener("click", async () => {
    const { value: cuenta } = await Swal.fire({
      title: "Inicio de sesión",
      input: "text",
      inputLabel: "Usuario",
      inputPlaceholder: "Ingresa tu usuario",
      showCancelButton: true,
      confirmButtonText: "Siguiente",
      cancelButtonText: "Cancelar"
    });

    if (!cuenta) return; // si cancela, no hace nada

    const { value: contrasena } = await Swal.fire({
      title: "Contraseña",
      input: "password",
      inputLabel: "Introduce tu contraseña",
      inputPlaceholder: "••••••",
      inputAttributes: { maxlength: 20 },
      showCancelButton: true,
      confirmButtonText: "Entrar",
      cancelButtonText: "Cancelar"
    });

    if (!contrasena) return;

    try {
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cuenta, contrasena })
      });

      const data = await res.json();

      if (res.ok) {
        Swal.fire("✅ Acceso permitido", `Bienvenido ${data.usuario.cuenta}`, "success");
        document.getElementById("userName").textContent = data.usuario.cuenta;
      } else {
        Swal.fire("❌ Error", data.error, "error");
      }
    } catch (err) {
      Swal.fire("⚠️ Error", "No se pudo conectar con el servidor", "error");
      console.error(err);
    }
  });
});
