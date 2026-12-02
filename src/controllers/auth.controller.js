const authService = require('../services/auth.service')
const userService = require('../services/user.service')

module.exports = {
    register: async (req, res, next) => res.status(200).json(await authService.register(req.body)),
    login: async (req, res, next) => res.json(await authService.login(req.body)),
    me: async (req, res, next) => res.json(await userService.getById(req.user.id)),

}