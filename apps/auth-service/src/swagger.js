// Remove unnecessary import
import swaggerAutogen from 'swagger-autogen'
console.log('Swagger-autogen version:', typeof swaggerAutogen)

const doc = {
    info: {
        title: 'Auth Service',
        description: 'Auth Service API Documentation',
        version: '1.0.0',
    },
    host: 'localhost:3000',
    schemes: ['http'],
}

const outputFile = './swagger-output.json'
// Include both the main file and the router to capture all endpoints
const endpointsFiles = ['./main.ts', './routes/*.ts']

// Add error handling to see what's going wrong
try {
    console.log('Starting swagger generation...')
    console.log('Output file:', outputFile)
    console.log('Endpoint files:', endpointsFiles)
    
    const swagger = swaggerAutogen()
    swagger(outputFile, endpointsFiles, doc)
        .then(() => {
            console.log('Swagger documentation generated successfully')
        })
        .catch(err => {
            console.error('Error generating swagger documentation:', err)
        })
} catch (error) {
    console.error('Exception caught:', error)
}
