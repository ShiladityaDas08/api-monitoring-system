import mongoose from 'mongoose'
import config from './index.js'
import logger from './logger.js'

/**
 * MongoDB database manager/connector
 */
class MongoConnection{
  constructor(){
    this.connection = null;
  }
/**
 * Connect to mongoDB
 * @returns {Promise<mongoose.Connection>}
 */
  async connect(){
    try {
      if(this.connection) {
        logger.info('MongoDB already connected');
        return this.connection
      }
      await mongoose.connect(config.mongo.uri,{
        dbNmae: config.mongo.dbName,
      })
      logger.info(`MongoDB connected successfully: ${config.mongo.uri}`)

      this.connection.on("error", err => {
        logger.error("MongoDB connection error", err)
      })

      this.connection.on("disconnected", () => {
        logger.error("MongoDB disconnected")
      })

      return this.connection;
    } catch (error) {
      logger.error('MongoDB connection error: ', error);
      throw error;
    }
  }

  /**
   * this helps to diconnect the active mongodb connection
   */
  async disconnect(){
    try {
      if(this.connection){
        await mongoose.disconnect();
        this.connection = null;
        logger.info("Mongodb disconnected successfully");
      }
    } catch (error) {
        logger.error('failed to disconnect to mongodb :', error);
        throw error;
    }
  }

  /**
   * get the active mongodb connection
   * @returns {mongoose.Connection}
   */
  getConnection(){
    return this.connection;
  }
}

export default new MongoConnection();