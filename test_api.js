const http = require('http');

function makeRequest(options, postData) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                resolve({ statusCode: res.statusCode, body: JSON.parse(data || '{}') });
            });
        });
        
        req.on('error', (e) => reject(e));
        
        if (postData) {
            req.write(JSON.stringify(postData));
        }
        req.end();
    });
}

async function runTests() {
    console.log('--- Testing CRUD Operations ---');
    
    // 1. Create
    console.log('\n[1] Creating a new item...');
    let res = await makeRequest({
        hostname: 'localhost',
        port: 3000,
        path: '/items',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }, { name: 'Test Item', description: 'This is a test item' });
    console.log('Status:', res.statusCode);
    console.log('Response:', res.body);
    
    const itemId = res.body.data.id;
    
    // 2. Read All
    console.log('\n[2] Reading all items...');
    res = await makeRequest({
        hostname: 'localhost',
        port: 3000,
        path: '/items',
        method: 'GET'
    });
    console.log('Status:', res.statusCode);
    console.log('Response:', res.body);
    
    // 3. Read Single
    console.log('\n[3] Reading item by ID:', itemId);
    res = await makeRequest({
        hostname: 'localhost',
        port: 3000,
        path: `/items/${itemId}`,
        method: 'GET'
    });
    console.log('Status:', res.statusCode);
    console.log('Response:', res.body);
    
    // 4. Update
    console.log('\n[4] Updating item', itemId);
    res = await makeRequest({
        hostname: 'localhost',
        port: 3000,
        path: `/items/${itemId}`,
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
    }, { name: 'Updated Item', description: 'This item has been updated' });
    console.log('Status:', res.statusCode);
    console.log('Response:', res.body);
    
    // 5. Delete
    console.log('\n[5] Deleting item', itemId);
    res = await makeRequest({
        hostname: 'localhost',
        port: 3000,
        path: `/items/${itemId}`,
        method: 'DELETE'
    });
    console.log('Status:', res.statusCode);
    console.log('Response:', res.body);
    
    // 6. Verify Deletion
    console.log('\n[6] Verifying deletion of item', itemId);
    res = await makeRequest({
        hostname: 'localhost',
        port: 3000,
        path: `/items/${itemId}`,
        method: 'GET'
    });
    console.log('Status:', res.statusCode);
    console.log('Response:', res.body);
}

runTests().catch(console.error);
