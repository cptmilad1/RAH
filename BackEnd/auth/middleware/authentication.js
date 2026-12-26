require('../../config/loadEnv')

const jwt = require('jsonwebtoken')
const db = require('../../db.js')

const authentication = async (req, res, next) => {
  try {
    const token = req.cookies?.access_token
    if (!token) return res.status(401).json({ message: 'Authentication required.' })

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const result = await db.query(
      'SELECT token_version AS "tokenVersion", is_active, role FROM users WHERE id = $1',
      [decoded.userId],
    )

    if (result.rowCount === 0) return res.status(401).json({ message: 'User not found.' })

    const user = result.rows[0]
    if (!user.is_active) return res.status(403).json({ message: 'This account is inactive.' })
    if (Number(decoded.tokenVersion) !== Number(user.tokenVersion)) {
      return res.status(401).json({ message: 'Token has been invalidated.' })
    }

    decoded.role = user.role
    req.user = decoded
    return next()
  } catch (err) {
    if (err.name === 'TokenExpiredError' || err.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid or expired access token.' })
    }
    return next(err)
  }
}

module.exports = authentication
