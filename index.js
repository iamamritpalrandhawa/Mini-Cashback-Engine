// require('express-async-errors');
const express = require('express')
const helmet = require('helmet');
const bodyParser = require('body-parser');
const User = require('./model/User.model')

const connectToMongo = require('./db');
const purchaseRouters = require('./routes/purchase.routes')
const cashbackRouters = require('./routes/cashback.routes')
const webhookRouters = require('./routes/webhook.routes')
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express()
app.use(helmet());
app.use(bodyParser.json());


app.use('/api/purchases', purchaseRouters)
app.use('/api/cashback', cashbackRouters)
app.use('/api/webhooks', webhookRouters)

app.get('/health', (req, res) => {
    res.send('Hello World!')
})
app.use(errorHandler);

const port = 3000
async function start() {
    connectToMongo();
    app.listen(port, () => {
        console.log(`Example app listening on port ${port}`)
    })
}
start().catch(err => {
    console.error('failed to start', err);
    process.exit(1);
})



app.post('/user', async (req, res) => {
    try {
        const { firstname, lastname } = req.body;

        const existingFirstname = await User.findOne({ firstname });
        if (existingFirstname) {
            return res.status(400).json({ error: "Sorry, this firstname already exists" });
        }

        const user = await User.create({ firstname, lastname });

        res.status(200).json({ success: true, user });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error occurred" });
    }

})
// app.post('/purchase', async (req, res) => {
//     try {
//         const purchase = req.body;
//         const amount = purchase.amount;
//         await Purchase.create(purchase);
//         const cashback = 0.10 * amount;
//         const cashbackobject = {
//             UserId: purchase.UserId,
//             state: "Pending",
//             cashbackamount: cashback
//         }
//         await Cashback.create(cashbackobject);
//         return res.status(200).send("Payment Success");
//     } catch (error) {
//         console.log(error);
//         res.status(500).send({ error: "Internal server error occurred" });
//     }

// })
// app.post('/cashback', async (req, res) => {
//     try {
//         const purchase = req.body;
//         const amount = purchase.amount;
//         await Purchase.create(purchase);
//         const cashback = 0.10 * amount;
//         const cashbackobject = {
//             UserId: purchase.UserId,
//             state: "Pending",
//             cashbackamount: cashback
//         }
//         await Cashback.create(cashbackobject);
//         return res.status(200).send("Payment Success");
//     } catch (error) {
//         console.log(error);
//         res.status(500).send({ error: "Internal server error occurred" });
//     }

// })
