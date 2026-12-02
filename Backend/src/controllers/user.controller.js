const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");

async function followUserController(req, res) {

    const followerUsername = req.user.username;
    const followeeUsername = req.params.username;

    if (followerUsername === followeeUsername) {
        return res.status(400).json({
            message: "You cannot follow yourself"
        })
    }

    const isFolloweeExists = await userModel.findOne({
        username: followeeUsername
    })

    if (!isFolloweeExists) {
        return res.status(404).json({
            message: "user not found!"
        })
    }

    const isAlreadyFollowing = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername
    })

    if (isAlreadyFollowing) {
        return res.status(200).json({
            message: `You are already follwing ${followeeUsername}`,
            follow: isAlreadyFollowing
        })
    }

    const followRecord = await followModel.create({
        follower: followerUsername,
        followee: followeeUsername,
        status: "pending"
    })

    res.status(201).json({
        message: `Follow request sent to ${followeeUsername}`,
        follow: followRecord
    })

}

async function unfollowUserController(req, res) {
    const followerUsername = req.user.username;
    const followeeUsername = req.params.username;

    const isUserFollowing = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername,
    })

    if (!isUserFollowing) {
        return res.status(200).json({
            message: `You are not following ${followeeUsername}`
        })
    }

    await followModel.findByIdAndDelete(isUserFollowing._id);

    res.status(200).json({
        message: `User ${followeeUsername} unfollowed successfully`
    })
}

async function getFollowRequestController(req, res) {

    const username = req.user.username;

    const requests = await followModel.find({
        followee: username,
        status: "pending"
    })

    return res.status(200).json({
        message: "Follow request fetched successfully",
        requests
    })
}

async function acceptFollowRequestController(req, res) {

    const username = req.user.username;
    const requestUser = req.params.username;

    const updateStatus = await followModel.findOneAndUpdate({
        follower: requestUser,
        followee: username,
        status: "pending"
    }, {
        $set: { status: "accepted" }
    }, {
        new: true,
        runValidators: true
    })

    if (!updateStatus) {
        return res.status(400).json({
            message: "Request not found"
        })
    }

    res.status(200).json({
        message: "Follow request accepted successfully",
        follow: updateStatus
    })

}

async function rejectFollowRequestController(req, res) {

    const username = req.user.username;
    const requestUser = req.params.username;

    const updateStatus = await followModel.findOneAndUpdate({
        follower: requestUser,
        followee: username,
        status: "pending"
    }, {
        $set: { status: "rejected" }
    }, {
        new: true,
        runValidators: true
    })

    if (!updateStatus) {
        return res.status(400).json({
            message: "Request not found"
        })
    }

    res.status(200).json({
        message: "Follow request rejected successfully",
        follow: updateStatus
    })

}

module.exports = {
    followUserController,
    unfollowUserController,
    getFollowRequestController,
    acceptFollowRequestController,
    rejectFollowRequestController
};