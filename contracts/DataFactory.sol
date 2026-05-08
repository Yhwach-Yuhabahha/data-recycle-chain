// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./DataRegistry.sol";

contract DataFactory {
    DataRegistry public immutable registry;

    event SnapshotCloned(uint256 indexed fromRecordId, uint256 indexed newRecordId);

    constructor(address registryAddress) {
        registry = DataRegistry(registryAddress);
    }

    function cloneToNewRecord(string calldata cid, string calldata dataHash, uint256 fromRecordId)
        external
        returns (uint256 newRecordId)
    {
        newRecordId = registry.createRecord(cid, dataHash);
        emit SnapshotCloned(fromRecordId, newRecordId);
    }
}
