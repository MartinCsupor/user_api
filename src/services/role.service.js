const roleRepository = require('../repositories/role.respository')

module.exports = {
    getAll() {
        return roleRepository.findAll()
    }
}