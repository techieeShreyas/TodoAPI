function homePingController(req, res) {
    // Collect the request
    // send it to the service
    // and then prepare and send response
    console.log({ msg: "OK" });
    return res.json({ msg: "OKay" });
}

function homeComingPingController(req, res) {
    console.log({ msg: "HomeComing" });
    return res.json({ msg: "HomeComing" });
}

module.exports = { homePingController, homeComingPingController };