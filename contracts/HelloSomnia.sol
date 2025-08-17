// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title HelloSomnia
 * @dev Contrato de exemplo para o Bootcamp Somnia DeFi
 * @author Seu Nome
 */
contract HelloSomnia {
    string public message;
    address public owner;
    uint256 public messageCount;
    
    event MessageUpdated(string newMessage, address updater, uint256 timestamp);
    event OwnerChanged(address oldOwner, address newOwner);
    
    /**
     * @dev Construtor do contrato
     * @param _message Mensagem inicial
     */
    constructor(string memory _message) {
        message = _message;
        owner = msg.sender;
        messageCount = 1;
        emit MessageUpdated(_message, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Atualiza a mensagem (apenas owner)
     * @param _newMessage Nova mensagem
     */
    function updateMessage(string memory _newMessage) public {
        require(msg.sender == owner, "HelloSomnia: Only owner can update message");
        require(bytes(_newMessage).length > 0, "HelloSomnia: Message cannot be empty");
        
        message = _newMessage;
        messageCount++;
        
        emit MessageUpdated(_newMessage, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Retorna a mensagem atual
     * @return Mensagem atual
     */
    function getMessage() public view returns (string memory) {
        return message;
    }
    
    /**
     * @dev Transfere ownership do contrato
     * @param _newOwner Novo owner
     */
    function transferOwnership(address _newOwner) public {
        require(msg.sender == owner, "HelloSomnia: Only owner can transfer ownership");
        require(_newOwner != address(0), "HelloSomnia: New owner cannot be zero address");
        
        address oldOwner = owner;
        owner = _newOwner;
        
        emit OwnerChanged(oldOwner, _newOwner);
    }
    
    /**
     * @dev Retorna informações do contrato
     * @return _message Mensagem atual
     * @return _owner Owner atual
     * @return _messageCount Número de mensagens
     */
    function getContractInfo() public view returns (
        string memory _message,
        address _owner,
        uint256 _messageCount
    ) {
        return (message, owner, messageCount);
    }
}
