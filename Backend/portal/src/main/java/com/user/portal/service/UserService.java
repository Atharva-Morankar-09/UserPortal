package com.user.portal.service;

import com.user.portal.model.User;
import com.user.portal.repository.UserRepository;
import com.user.portal.request.LoginRequest;
import org.slf4j.ILoggerFactory;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private static final Logger log = LoggerFactory.getLogger(UserService.class);
    @Autowired
    private UserRepository userRepository;

    //@Autowired
    //private BCryptPasswordEncoder passwordEncoder;
    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    public Boolean signup(User newUser){

        if(userRepository.findByEmail(newUser.getEmail())==null){
            newUser.setPassword(passwordEncoder.encode(newUser.getPassword()));
            userRepository.save(newUser);
            log.info("User {}, successfully created with UserId {}!", newUser.getName(), newUser.getId());
            return true;
        }
        else{
            log.info("User {}, already exists with UserId {}", newUser.getName(), newUser.getId());
            return false;
        }
    }

    public Boolean login(LoginRequest loginRequest){
        User user = userRepository.findByEmail(loginRequest.getEmail());
        if(user==null){
            return false;
            //return "User doesn't exist. Please Register. Invalid Email";
        }

        Boolean passwordMatcher = passwordEncoder.matches(loginRequest.getPassword(), user.getPassword());

        if(passwordMatcher){
            log.info("User with email {}, successfully logged in!", loginRequest.getEmail());
        }
        else{
            log.info("Password doesn't match for User with email {}", loginRequest.getEmail());
        }

        return passwordMatcher;
        //return passwordMatcher?"Success":"Wrong Password";
    }
}
