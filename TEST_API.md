# Prueba de API - Medexa

## Verificar conexión con curl

```bash
curl -X POST https://medexa-api-ayexf7gsf7dncsdy.centralus-01.azurewebsites.net/api/login/authentication \
  -H "Content-Type: application/json" \
  -d '{"username":"maria","password":"TU_PASSWORD_AQUI"}'
```

## Verificar con código JavaScript (copia en la consola del navegador)

```javascript
fetch('https://medexa-api-ayexf7gsf7dncsdy.centralus-01.azurewebsites.net/api/login/authentication', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    username: 'maria',
    password: 'TU_PASSWORD_AQUI'
  })
})
.then(res => res.json())
.then(data => console.log('Respuesta:', data))
.catch(err => console.error('Error:', err));
```

## Posibles problemas:

1. **CORS**: Si el API no permite requests desde localhost:5173
2. **Formato de datos**: La API podría esperar los datos en un formato diferente
3. **Headers adicionales**: La API podría requerir headers específicos
4. **Credenciales incorrectas**: Usuario o contraseña incorrectos
5. **API no disponible**: El servidor podría estar caído o no accesible
