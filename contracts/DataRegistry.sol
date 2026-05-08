// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DataRegistry {
    struct Record {
        uint256 id;
        string cid;
        string dataHash;
        uint256 version;
        address owner;
        uint256 timestamp;
        bool exists;
    }

    uint256 public count;
    mapping(uint256 => Record) private records;

    event RecordCreated(uint256 indexed id, string cid, string dataHash, uint256 version, address indexed owner);
    event RecordUpdated(uint256 indexed id, string cid, string dataHash, uint256 version, address indexed owner);

    function createRecord(string calldata cid, string calldata dataHash) external returns (uint256) {
        count += 1;
        records[count] = Record({
            id: count,
            cid: cid,
            dataHash: dataHash,
            version: 1,
            owner: msg.sender,
            timestamp: block.timestamp,
            exists: true
        });

        emit RecordCreated(count, cid, dataHash, 1, msg.sender);
        return count;
    }

    function updateRecord(uint256 id, string calldata cid, string calldata dataHash) external {
        require(records[id].exists, "record not found");
        require(records[id].owner == msg.sender, "not owner");

        records[id].cid = cid;
        records[id].dataHash = dataHash;
        records[id].version += 1;
        records[id].timestamp = block.timestamp;

        emit RecordUpdated(id, cid, dataHash, records[id].version, msg.sender);
    }

    function getRecord(uint256 id) external view returns (Record memory) {
        require(records[id].exists, "record not found");
        return records[id];
    }
}
