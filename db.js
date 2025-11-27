
const mongoose = require('mongoose')
const mongoURL = 'mongodb://localhost:27017/UserAPP';

const connectToMongo = async () => {
    mongoose
        .connect(mongoURL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        })
        .then(() => console.log('MongoDB connected'))
        .catch((err) => console.error('MongoDB connection error:', err));
};

module.exports = connectToMongo;

