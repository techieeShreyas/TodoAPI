function custom1(req, res) {
    console.log("Custom 1");
    return res.json({ msg: "Custom1" });
}
module.exports = custom1;