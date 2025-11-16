package com.user.portal.controller;

import com.user.portal.model.User;
import com.user.portal.repository.UserRepository;
import com.user.portal.request.LoginRequest;
import com.user.portal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class UserController {

    @Autowired
    private UserService userService;
    @Autowired
    private UserRepository userRepository;

    @CrossOrigin(origins = "http://localhost:3000")
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @CrossOrigin(origins = "http://localhost:3000")
    @PostMapping("/signup")
    Boolean signup(@RequestBody User newUser){
        return userService.signup(newUser);
    }

    @CrossOrigin(origins = "http://localhost:3000")
    @PostMapping("/login")
    Boolean login(@RequestBody LoginRequest loginRequest){
        return userService.login(loginRequest);
    }
}
